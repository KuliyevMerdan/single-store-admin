import { Banner, Button } from '@telegram-apps/telegram-ui';
import { useNavigate } from 'react-router-dom';
import '@telegram-apps/telegram-ui/dist/styles.css';


export const BannerSection = () => {
    const navigate = useNavigate();
    return(
        <Banner
            background={<img alt="Nasa streams" src="https://www.nasa.gov/wp-content/uploads/2023/10/streams.jpg?resize=1536,864" style={{width: '100%'}}/>}
            header="Welcome to Start Shop"
            subheader="Manage your shop here"
            type="section"
        >
             <Button
                size="s"
                onClick={()=>navigate('/shop')               
                }
             >
            Edit
            </Button>
        </Banner>   
)
}
