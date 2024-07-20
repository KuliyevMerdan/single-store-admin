import {List, Section } from '@telegram-apps/telegram-ui';
import { BannerSection } from '../../components/Banner';
import { CellSection}  from '../../components/Cell';
import '@telegram-apps/telegram-ui/dist/styles.css';

export const Dashboard = () => {
  return(
    <List
    style={{
      background: 'var(--tgui--secondary_bg_color)',
      padding: 10
    }}
    >
      <Section >
        <BannerSection />
      </Section>    
      <Section >
       <CellSection />
      </Section>
    </List>

 )
}

