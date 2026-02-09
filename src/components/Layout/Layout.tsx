import { useState, type FC, type ReactNode } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Layout as AntdLayout, Avatar, Button, Menu } from 'antd';
import { MenuFoldOutlined, MenuUnfoldOutlined } from "@ant-design/icons";
import { NAVIGATION } from "../../constants";
import styles from './Layout.module.scss'

type TLayoutProps = {
  children: ReactNode;
};

const { Header, Sider, Content } = AntdLayout;

const Layout: FC<TLayoutProps> = ({ children }) => {
  const [collapsed, setCollapsed] = useState(false);
  const location = useLocation();

  const navigate = useNavigate();

  const handleMenuClick = (item: { key: string }) => {
    navigate(item.key);
  };

  return (
    <AntdLayout className={styles.layout}>
      <Sider 
        trigger={null}
        collapsible 
        collapsed={collapsed}
      >
        <Menu
          theme="dark"
          selectedKeys={[location.pathname]}
          items={NAVIGATION}
          onClick={handleMenuClick}
        />
      </Sider>
      <AntdLayout>
        <Header className={styles.layout__header}>
          <Button
            type="text"
            icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
            onClick={() => setCollapsed(!collapsed)}
          />
          <Avatar shape="square" src="https://mobx.js.org/assets/mobx.png" />
        </Header>
        <Content className={styles.layout__content}>
          {children}
        </Content>
      </AntdLayout>
    </AntdLayout>
)};

export { Layout };
