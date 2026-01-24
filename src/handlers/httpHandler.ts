import type { Express, Request, Response } from "express";
class httpHandler {
  app: Express;
  constructor(app: Express) {
    this.app = app;
    this.app.get("/", (req: Request, res: Response) => {
      res.status(200).json({
        sucess: true,
        message: "hello from express server",
      });
    });
  }
}
export default httpHandler;
