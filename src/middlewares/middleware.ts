// logs fetch requests for files we serve statically
import type { Request, Response, NextFunction } from 'express'

export default (req: Request, _res: Response, next: NextFunction) => {
  console.log(`Fetching ${req.url} from public directory`)
  next()  // So that after logging it actually fetches the image from our directory otherwise it might return without doing the task
}
