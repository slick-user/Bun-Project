// Controllers hadnle requests, call services/models, return responses 
import type { Request, Response } from 'express'

/* Here we have async in case we have to await some data that is fetched for this route, in this case there is none, 
* there is no use for async */
export const home = async (_req: Request, res: Response) => {
  res.send('Hello World! Trying to use only Express')
}

export const hello = async (_req: Request, res: Response) => {
  res.send('these are things you have done before but we try them again')
}
