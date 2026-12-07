import { notFound } from "next/navigation";
import { ContactStrip, PageIntro, siteMetadata } from "@/components/marketing/conduit-site/Content";
import { services } from "@/components/marketing/conduit-site/services";
import s from "@/components/marketing/conduit-site/site.module.css";
type Props = { params: Promise<{ service: string }> };
export function generateStaticParams() { return services.map(({ slug }) => ({ service: slug })); }
export async function generateMetadata({ params }: Props) {
  const { service } = await params;
  const data = services.find(({ slug }) => slug === service);
  if (!data) notFound();
  return siteMetadata(data.title, `/services/${data.slug}`, data.description);
}
export default async function Service({ params }: Props) {
  const { service } = await params;
  const data = services.find(({ slug }) => slug === service);
  if (!data) notFound();
  return <><PageIntro label={data.title} title={data.heading} description={data.description} /><dl className={s.specs}><div><dt>What we connect</dt><dd>{data.inputs}</dd></div><div><dt>What you get</dt><dd>{data.outcomes}</dd></div><div><dt>How we test it</dt><dd>{data.checks}</dd></div></dl><ContactStrip /></>;
}
