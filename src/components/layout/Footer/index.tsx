import { format, isValid } from 'date-fns'
import type { FC } from 'react'

export type ServerVersion = Readonly<{
  version: string
  date: string
}>

const Footer: FC<{ date: Date; serverVersion?: ServerVersion }> = ({
  date,
  serverVersion,
}) => {
  const serverBuildDate = serverVersion ? new Date(serverVersion.date) : undefined
  const formattedServerBuildDate =
    serverBuildDate && isValid(serverBuildDate)
      ? format(serverBuildDate, 'yyyy-MM-dd HH:mm:ss')
      : serverVersion?.date

  return (
    <div className="bg-light py-3 mt-5">
      <div className="text-center">
        <small>&copy; 2021-{format(date, 'yyyy')} Arthur, AgricolaDevJP</small>
      </div>
      <div className="text-center">
        <small>Last Modified: {format(date, 'yyyy-MM-dd HH:mm:ss')}</small>
      </div>
      {serverVersion && (
        <div className="text-center">
          <small>
            Server: {serverVersion.version}
            {formattedServerBuildDate && ` (Built: ${formattedServerBuildDate})`}
          </small>
        </div>
      )}
    </div>
  )
}

export default Footer
