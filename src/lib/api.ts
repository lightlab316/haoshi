export const fetchFormResponses = async (formId: string, accessToken: string) => {
  try {
    const res = await fetch(`https://forms.googleapis.com/v1/forms/${formId}/responses`, {
      headers: {
        Authorization: `Bearer ${accessToken}`
      }
    });
    if (!res.ok) {
      throw new Error(`Google Forms API 錯誤: ${res.statusText}`);
    }
    return await res.json();
  } catch (error) {
    console.error('Error fetching form responses:', error);
    throw error;
  }
};

export const fetchFormBody = async (formId: string, accessToken: string) => {
  try {
    const res = await fetch(`https://forms.googleapis.com/v1/forms/${formId}`, {
      headers: {
        Authorization: `Bearer ${accessToken}`
      }
    });
    if (!res.ok) {
      throw new Error(`Google Forms API 錯誤: ${res.statusText}`);
    }
    return await res.json();
  } catch (error) {
    console.error('Error fetching form body:', error);
    throw error;
  }
};

function parseCSV(csvText: string) {
  const lines: string[][] = [];
  let row: string[] = [];
  let inQuotes = false;
  let current = '';

  for (let i = 0; i < csvText.length; i++) {
    const char = csvText[i];
    const nextChar = csvText[i + 1];

    if (char === '"') {
      if (inQuotes && nextChar === '"') {
        current += '"';
        i++;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (char === ',' && !inQuotes) {
      row.push(current.trim());
      current = '';
    } else if ((char === '\n' || char === '\r') && !inQuotes) {
      if (char === '\r' && nextChar === '\n') {
        i++;
      }
      row.push(current.trim());
      if (row.some(cell => cell.length > 0)) {
        lines.push(row);
      }
      row = [];
      current = '';
    } else {
      current += char;
    }
  }
  if (current || row.length > 0) {
    row.push(current.trim());
    if (row.some(cell => cell.length > 0)) {
      lines.push(row);
    }
  }

  if (lines.length === 0) return { responses: [], questionMap: {} };

  const headers = lines[0];
  const questionMap: Record<string, string> = {};
  headers.forEach((h, hIdx) => {
    questionMap[hIdx.toString()] = h;
  });

  const responses = lines.slice(1).map((r, index) => {
    const answers: Record<string, { textAnswers: { answers: { value: string }[] } }> = {};
    headers.forEach((h, hIdx) => {
      answers[hIdx.toString()] = {
        textAnswers: {
          answers: [{ value: r[hIdx] || '' }]
        }
      };
    });
    return {
      responseId: `sheet_row_${index + 1}`,
      createTime: r[0] || new Date().toISOString(),
      answers,
      isSheetRow: true
    };
  });

  return { responses, questionMap };
}

export const fetchSheetValues = async (sheetId: string, accessToken?: string) => {
  // 1. Try Google Sheets API with OAuth token if provided
  if (accessToken) {
    try {
      const res = await fetch(`https://sheets.googleapis.com/v4/spreadsheets/${sheetId}/values/A1:Z500`, {
        headers: { Authorization: `Bearer ${accessToken}` }
      });
      if (res.ok) {
        const data = await res.json();
        const values: string[][] = data.values || [];
        if (values.length > 0) {
          const headers = values[0];
          const questionMap: Record<string, string> = {};
          headers.forEach((h, hIdx) => {
            questionMap[hIdx.toString()] = h;
          });

          const responses = values.slice(1).map((r, index) => {
            const answers: Record<string, { textAnswers: { answers: { value: string }[] } }> = {};
            headers.forEach((h, hIdx) => {
              answers[hIdx.toString()] = {
                textAnswers: {
                  answers: [{ value: r[hIdx] || '' }]
                }
              };
            });
            return {
              responseId: `sheet_row_${index + 1}`,
              createTime: r[0] || new Date().toISOString(),
              answers,
              isSheetRow: true
            };
          });
          return { responses, questionMap };
        }
      }
    } catch (e) {
      console.warn('Google Sheets API call failed, trying CSV export fallback:', e);
    }
  }

  // 2. Fallback to public gviz/tq CSV export
  const csvRes = await fetch(`https://docs.google.com/spreadsheets/d/${sheetId}/gviz/tq?tqx=out:csv`);
  if (!csvRes.ok) {
    throw new Error('無法讀取 Google 試算表，請確認連結與共用權限');
  }
  const csvText = await csvRes.text();
  return parseCSV(csvText);
};
