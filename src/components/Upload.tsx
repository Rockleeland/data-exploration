import { useCallback } from 'react'
import { useDropzone } from 'react-dropzone'
import { useNavigate } from '@tanstack/react-router'
import { parseJSONFile } from '../utils/fileParser'
import { useDataStore } from '../stores/dataStore'

export const Upload = () => {
  const navigate = useNavigate()
  const {
    dataset,
    setData,
    clearData,
    isLoading,
    error,
    setLoading,
    setError,
  } = useDataStore()

  const onDrop = useCallback(
    (acceptedFiles: Array<File>) => {
      setLoading(true)
      setError(null)

      acceptedFiles.forEach((file: File) => {
        const reader = new FileReader()

        reader.onabort = () => {
          setError('File reading was aborted')
          setLoading(false)
        }

        reader.onerror = () => {
          setError('File reading has failed')
          setLoading(false)
        }

        reader.onload = async () => {
          try {
            const content = reader.result as ArrayBuffer

            const parsedData = await parseJSONFile(file, content)

            setData(file.name, parsedData)
            navigate({ to: '/data' })
          } catch (err) {
            setError(
              err instanceof Error ? err.message : 'Failed to process file',
            )
            console.error('Error processing file:', err)
          } finally {
            setLoading(false)
          }
        }

        reader.readAsArrayBuffer(file)
      })
    },
    [setData, setLoading, setError, navigate],
  )

  const { getRootProps, getInputProps } = useDropzone({
    onDrop,
    accept: {
      'application/json': ['.json'],
    },
    maxSize: 10 * 1024 * 1024,
  })

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md mx-auto">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-900 mb-8">Upload Data</h1>

          {error && (
            <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-lg">
              <p className="text-red-600 text-sm">{error}</p>
            </div>
          )}

          <div
            {...getRootProps()}
            className={`border-2 rounded-lg p-8 text-center transition-colors cursor-pointer border-gray-300 hover:border-gray-400`}
          >
            <input {...getInputProps()} disabled={isLoading} />

            {isLoading ? (
              <div className="flex flex-col items-center">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mb-4"></div>
                <p className="text-blue-600">Processing file...</p>
              </div>
            ) : (
              <>
                <p className="text-gray-600 mb-2">
                  Drag and drop files or click to select files
                </p>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
