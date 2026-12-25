"use client";

import React from "react";
import ContentParagraph from "../content-paragraph";

type ProfileDescriptionProps = {
  description?: React.ReactNode;
};

const ProfileDescription = ({
  description = (
    <span>
      <span className="font-medium text-foreground italic">
        I&apos;m a software engineer building agent-native applications.
      </span>{" "}
      Across Intozi and Plane, I&apos;ve worked on everything from real-time
      video infrastructure to user-facing product. Right now I&apos;m at
      Intozi, taking the raw output of vision AI and vision-language models and
      turning it into something people can rely on, through pipelines,
      evaluation and product features. A swarm of agents
      does the building, and I make the decisions.{" "}
      <span className="font-medium text-foreground italic">
        What I care about is impact, not tooling debates.
      </span>
    </span>
  ),
}: ProfileDescriptionProps) => {
  return (
    <div className="flex flex-row gap-6 items-center border-b border-dotted border-border py-12 px-6">
      <ContentParagraph>
        <span className="text-lg">{description}</span>
      </ContentParagraph>
    </div>
  );
};

export default ProfileDescription;
