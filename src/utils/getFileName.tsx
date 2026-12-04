
/**
 * Extracts the file name from a given full path or file name string.
 * 
 * @param fullName - The full path or file name string, which may be undefined.
 * @returns The file name without its extension and path, or an empty string if the input is undefined.
 */
export default function getFileName(fullName: string | undefined): string {
  let fileNameOutput: string = fullName ?? ''

  if (fileNameOutput.includes('.')) {
      const lastIndex = fileNameOutput.lastIndexOf('.')
      fileNameOutput = fileNameOutput.slice(0, lastIndex)
  }

  if (fileNameOutput.includes('/')) {
      const lastIndex = fileNameOutput.lastIndexOf('/')
      fileNameOutput = fileNameOutput.slice(lastIndex + 1)
  }
  return fileNameOutput
}