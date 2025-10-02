export interface ParsedData {
  headers: Array<string>
  rows: Array<Record<string, any>>
  totalRows: number
  fileType: 'json'
}

export const parseJSONFile = async (file: File, content: ArrayBuffer): Promise<ParsedData> => {
  const fileExtension = file.name.split('.').pop()?.toLowerCase()
  
  if (fileExtension !== 'json') {
    throw new Error('Only JSON files are supported')
  }
  
  return parseJSON(content)
}

const parseJSON = (content: ArrayBuffer): Promise<ParsedData> => {
  const text = new TextDecoder().decode(content)
  
  try {
    const data = JSON.parse(text)
    
    let rows: Array<Record<string, any>>
    
    if (Array.isArray(data)) {
      rows = data
    } else if (typeof data === 'object' && data !== null) {
      const arrayKeys = Object.keys(data).filter(key => Array.isArray(data[key]))
      if (arrayKeys.length > 0) {
        rows = data[arrayKeys[0]]
      } else {
        rows = [data]
      }
    } else {
      throw new Error('Invalid JSON structure')
    }
    
    if (rows.length === 0) {
      throw new Error('JSON file contains no data')
    }
    
    return {
      rows,
      totalRows: rows.length,
      fileType: 'json' as const
    }
  } catch (error) {
    throw new Error(`Invalid JSON format: ${error instanceof Error ? error.message : 'Unknown error'}`)
  }
}
