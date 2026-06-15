import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, protectedProcedure, router } from "./_core/trpc";
import { z } from "zod";
import { saveCertification, removeSavedCertification, getUserSavedCertifications } from "./db";

export const appRouter = router({
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  certifications: router({
    save: protectedProcedure
      .input(z.object({
        certificationId: z.number(),
        certificationName: z.string(),
      }))
      .mutation(async ({ ctx, input }) => {
        await saveCertification(ctx.user.id, input.certificationId, input.certificationName);
        return { success: true };
      }),

    remove: protectedProcedure
      .input(z.object({
        certificationId: z.number(),
      }))
      .mutation(async ({ ctx, input }) => {
        await removeSavedCertification(ctx.user.id, input.certificationId);
        return { success: true };
      }),

    list: protectedProcedure
      .query(async ({ ctx }) => {
        const saved = await getUserSavedCertifications(ctx.user.id);
        return saved.map(s => s.certificationId);
      }),
  }),
});

export type AppRouter = typeof appRouter;
