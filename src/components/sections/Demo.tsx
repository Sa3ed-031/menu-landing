import QRCode from "qrcode";
import type { DemoSection } from "@/types/content";
import type { SectionComponentProps } from "@/types/sections";
import { theme } from "@/config/theme";

import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { PhoneFrame } from "@/components/ui/PhoneFrame";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { LiveScreen } from "@/components/ui/LiveScreen";

export async function Demo({
  data,
  variant,
  isFirst,
}: SectionComponentProps<DemoSection>) {
  // الـ QR بينعمل وقت البناء، فما في أي جافاسكربت زيادة عند الزائر
  const qrSvg = await QRCode.toString(data.url, {
    type: "svg",
    margin: 0,
    color: { dark: theme.colors.foreground, light: "#0000" },
  });

  return (
    <Section id="demo" variant={variant} isFirst={isFirst}>
      <Reveal>
        <SectionHeading title={data.title} subtitle={data.subtitle} />
      </Reveal>

      <div className="lg:flex-row lg:gap-20 w-full flex flex-col items-center justify-center gap-10">
        <Reveal direction="none">
          <PhoneFrame>
            <LiveScreen src={data.url} title={data.title} />
          </PhoneFrame>
        </Reveal>

        <Reveal
          delay={0.15}
          className="lg:items-start text-center flex flex-col items-center gap-6"
        >
          <div className="lg:flex hidden flex-col items-center gap-3">
            <div
              className="size-48 p-5 rounded-3xl shadow-lg border border-border bg-surface [&>svg]:w-full [&>svg]:h-full"
              dangerouslySetInnerHTML={{ __html: qrSvg }}
            />
            <p className="text-sm text-muted">{data.qrLabel}</p>
          </div>

          <Button href={data.cta.href} size="lg">
            {data.cta.label}
          </Button>
        </Reveal>
      </div>
    </Section>
  );
}
