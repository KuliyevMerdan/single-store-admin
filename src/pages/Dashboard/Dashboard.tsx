
import {List, Section } from '@telegram-apps/telegram-ui';
import { BannerSection } from '../../components/Banner';
import { CellSection}  from '../../components/Cell';
import '@telegram-apps/telegram-ui/dist/styles.css';


export const Dashboard = () => {
  return(
    <List>
      <Section>
        <BannerSection />
        <CellSection/>
      </Section>
    </List>
)
};