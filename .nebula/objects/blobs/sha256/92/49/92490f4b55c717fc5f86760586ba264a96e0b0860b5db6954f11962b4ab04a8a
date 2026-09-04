"use client";

import { motion, useReducedMotion } from "motion/react";
import { BrowserFrame } from "./browser-frame";

const navItems = ["Home", "Projects", "Files", "Messages", "Team"];
const files = [
  { name: "Launch plan", meta: "Updated just now" },
  { name: "Brand assets", meta: "12 files" },
  { name: "Q3 budget", meta: "Shared with 4" },
];
const messages = [
  { author: "Mikayla", body: "Assets are in the launch folder." },
  { author: "You", body: "Perfect — moving this to review.", self: true },
];
const teammates = ["M", "J", "A", "E"];

/**
 * A miniature of the Astracollab workspace: files, chat, and presence
 * living on one surface. Plays through as it scrolls into view.
 */
export const WorkspaceVignette = () => {
  const reduce = useReducedMotion();
  const play = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 10 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, margin: "-10% 0px" },
          transition: { duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] as const },
        };

  return (
    <BrowserFrame label="astracollab.app">
      <div className="flex h-[280px] text-[11px] sm:h-[320px]">
        <aside className="hidden w-32 shrink-0 flex-col gap-1 border-r border-border/60 bg-muted/25 p-3 sm:flex">
          <p className="mb-2 font-medium text-foreground">Helix Labs</p>
          {navItems.map((item, index) => (
            <motion.span
              key={item}
              {...play(0.1 + index * 0.06)}
              className="rounded-md px-2 py-1 text-muted-foreground data-[active=true]:bg-background data-[active=true]:text-foreground"
              data-active={item === "Files"}
            >
              {item}
            </motion.span>
          ))}
        </aside>

        <div className="flex min-w-0 flex-1 flex-col">
          <div className="flex items-center justify-between border-b border-border/60 px-4 py-2.5">
            <motion.p {...play(0.15)} className="font-medium text-foreground">
              Q3 Launch
            </motion.p>
            <div className="flex -space-x-1.5">
              {teammates.map((initial, index) => (
                <motion.span
                  key={initial}
                  initial={reduce ? undefined : { scale: 0, opacity: 0 }}
                  whileInView={reduce ? undefined : { scale: 1, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{
                    type: "spring",
                    stiffness: 400,
                    damping: 20,
                    delay: 0.5 + index * 0.09,
                  }}
                  className="grid size-5 place-items-center rounded-full border border-background bg-primary/15 text-[9px] font-medium text-foreground"
                >
                  {initial}
                </motion.span>
              ))}
            </div>
          </div>

          <div className="grid flex-1 gap-3 p-4 sm:grid-cols-2">
            <div className="space-y-2">
              {files.map((file, index) => (
                <motion.div
                  key={file.name}
                  {...play(0.3 + index * 0.12)}
                  className="rounded-lg border border-border/60 bg-background/60 p-2.5"
                >
                  <p className="font-medium text-foreground">{file.name}</p>
                  <p className="text-[10px] text-muted-foreground">
                    {file.meta}
                  </p>
                </motion.div>
              ))}
            </div>

            <div className="flex flex-col justify-end gap-2">
              {messages.map((message, index) => (
                <motion.div
                  key={message.author}
                  {...play(0.75 + index * 0.25)}
                  className={
                    message.self
                      ? "ml-auto max-w-[85%] rounded-xl rounded-br-sm bg-primary/12 px-2.5 py-1.5 text-foreground"
                      : "max-w-[85%] rounded-xl rounded-bl-sm bg-muted px-2.5 py-1.5 text-foreground"
                  }
                >
                  <span className="block text-[9px] text-muted-foreground">
                    {message.author}
                  </span>
                  {message.body}
                </motion.div>
              ))}

              <motion.div
                {...play(1.3)}
                className="flex w-fit items-center gap-1 rounded-full bg-muted px-2.5 py-1.5"
                aria-hidden="true"
              >
                {[0, 1, 2].map((dot) => (
                  <motion.span
                    key={dot}
                    className="size-1 rounded-full bg-muted-foreground"
                    animate={reduce ? undefined : { opacity: [0.25, 1, 0.25] }}
                    transition={{
                      duration: 1.2,
                      repeat: Infinity,
                      delay: dot * 0.18,
                    }}
                  />
                ))}
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </BrowserFrame>
  );
};
