import { buttonVariants } from "@/components/ui/button";
import { collaborators, getCollaboratorAvatarUrl } from "@/lib/collaborators";
import { cn } from "@/lib/utils";

export function WorkedWith({ className }: { className?: string }) {
  return (
    <section className={cn("flex w-full flex-col items-start gap-3", className)}>
      <h2 className="text-sm font-light tracking-tight text-white/70">
        People I have worked with
      </h2>
      {collaborators.length > 0 ? (
        <div className="flex flex-wrap gap-2.5">
          {collaborators.map((person) => (
          <a
            key={person.instagram}
            href={person.instagram}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${person.name} on Instagram`}
            className={cn(
              buttonVariants({ variant: "secondary" }),
              "landing-control h-auto min-h-11 rounded-full py-1.5 pr-4 pl-1.5 font-light! hover:scale-[1.03]"
            )}
          >
            <img
              src={getCollaboratorAvatarUrl(person.username)}
              alt=""
              width={32}
              height={32}
              loading="lazy"
              className="size-8 shrink-0 rounded-full object-cover"
            />
            <span>{person.name}</span>
          </a>
        ))}
        </div>
      ) : null}
    </section>
  );
}
