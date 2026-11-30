import { NextFunction, Request, RequestHandler, Response } from "express";

/**
 * Valeurs par défaut alignées sur celles des types Express.
 * Elles conservent le comportement de `Request` et `Response` lorsque
 * aucun type générique n'est fourni (`req.body` reste notamment `any`).
 */
type DefaultParams = Request["params"];
type DefaultBody = Request["body"];
type DefaultQuery = Request["query"];

/**
 * Type d'un handler Express asynchrone.
 *
 * Les paramètres génériques reprennent ceux de `Request` :
 * - `P` : type de `req.params`
 * - `ResBody` : type du corps de réponse (`res.json()`)
 * - `ReqBody` : type de `req.body`
 * - `ReqQuery` : type de `req.query`
 */
export type AsyncRequestHandler<
  P = DefaultParams,
  ResBody = DefaultBody,
  ReqBody = DefaultBody,
  ReqQuery = DefaultQuery,
> = (
  req: Request<P, ResBody, ReqBody, ReqQuery>,
  res: Response<ResBody>,
  next: NextFunction
) => Promise<void> | Promise<unknown>;

/**
 * Enveloppe une fonction asynchrone pour gérer les erreurs de manière centralisée.
 * Les erreurs, synchrones comme asynchrones, sont transmises au middleware
 * `next()` d'Express.
 *
 * @param fn - La fonction asynchrone à envelopper
 * @returns Un handler Express qui transmet les erreurs à `next()`
 *
 * @example
 * ```typescript
 * import express from "express";
 * import asyncHandler from "async-express-error";
 *
 * const app = express();
 *
 * app.get(
 *   "/users/:id",
 *   asyncHandler(async (req, res) => {
 *     const user = await getUserById(req.params.id);
 *     res.json(user);
 *   })
 * );
 * ```
 */
function asyncHandler<
  P = DefaultParams,
  ResBody = DefaultBody,
  ReqBody = DefaultBody,
  ReqQuery = DefaultQuery,
>(
  fn: AsyncRequestHandler<P, ResBody, ReqBody, ReqQuery>
): RequestHandler<P, ResBody, ReqBody, ReqQuery> {
  return (req, res, next): void => {
    try {
      Promise.resolve(fn(req, res, next)).catch(next);
    } catch (error) {
      next(error);
    }
  };
}

export default asyncHandler;
export { asyncHandler };
