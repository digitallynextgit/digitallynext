import { NextModel } from '@/features/homepage';
import { getNextService, getServices, type ServiceEntry } from '../lib';
import { ServiceCapabilities } from './service-capabilities';
import { ServiceEnquiry } from './service-enquiry';
import { ServiceFaqs } from './service-faqs';
import { ServiceHero } from './service-hero';
import { ServiceMeasures } from './service-measures';
import { ServiceNeeds } from './service-needs';
import { ServiceWork } from './service-work';

/**
 * One service page, in the briefs' order: discover (hero, buyer needs), evaluate (what we do, as
 * a deck of cards; how we work, as the homepage's NEXT Model section as it is), trust (selected
 * work, what success looks like) and act (questions, enquiry). The grounds alternate paper, black,
 * chalk, red, black, paper, white.
 */
export function ServicePage({ service }: { service: ServiceEntry }) {
  const { page } = service;
  return (
    <>
      <ServiceHero service={service} total={getServices().length} />
      <ServiceNeeds title={page.needs.title} items={page.needs.items} />
      <ServiceCapabilities
        slug={service.slug}
        title={page.capabilities.title}
        items={page.capabilities.items}
        icon={service.icon}
      />
      <NextModel />
      <ServiceWork title={page.work.title} items={page.work.items} />
      <ServiceMeasures title={page.measures.title} items={page.measures.items} />
      <ServiceFaqs items={page.faqs} />
      <ServiceEnquiry
        service={service}
        title={page.enquiry.title}
        line={page.enquiry.line}
        next={getNextService(service.slug)}
      />
    </>
  );
}
