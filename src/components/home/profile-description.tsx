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
        I&apos;ve been building software for five years, and right now
        I&apos;m focused on agent-native applications.
      </span>{" "}
      At Intozi, I work with vision AI and vision-language models, building the
      pipelines, evaluation and product features that turn raw model output
      into something people can rely on. I started out here on real-time video
      infrastructure, spent a year shipping product at Plane, and came back to
      work closer to the models. Day to day, I direct a swarm of agents: I make
      the decisions, they build.{" "}
      <span className="font-medium text-foreground italic">
        What matters to me is impact, not tooling debates.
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
