import { Cell, Divider, List } from "@telegram-apps/telegram-ui";


const CategoriesPage = () => {

    return (
        <List
             style={{
             background: 'var(--tgui--secondary_bg_color)',
             padding: 16
             }}
        >
         <div
            style={{
            background: 'var(--tgui--bg_color)'
         }}
        >
        <Cell>
          Divider is under
         </Cell>

        <Divider />
        
        <Cell>
          Divider is above
         </Cell>
        </div>
</List>
    )
};