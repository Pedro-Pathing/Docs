'use client';
import { DynamicCodeBlock } from "fumadocs-ui/components/dynamic-codeblock";
import { useLatestRelease } from "@/hooks/useLatestRelease";

export default function PedroImplementation() {
    const latestPedroVersion = useLatestRelease("PedroPathing");
    const latestTuningVersion = useLatestRelease("AutoTune");

    return (
        <DynamicCodeBlock 
            lang="groovy"
            code={`implementation 'com.pedropathing:revhub:${latestPedroVersion}'\nimplementation 'com.pedropathing:tuning:${latestTuningVersion}'`}
        />
    )
}