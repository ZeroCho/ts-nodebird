import React, { FC, ReactElement } from 'react';
import Link from 'next/link';
import { Col, Input, Menu, Row } from 'antd';
import { useAppSelector } from '../hooks/useAppSelector';
import Router from 'next/router';
import LoginForm from '../containers/LoginForm';
import UserProfile from '../containers/UserProfile';

interface Props {
  children: ReactElement;
}

const AppLayout: FC<Props> = ({ children }) => {
  const { me } = useAppSelector((state) => state.user);

  const onSearch = (value) => {
    Router.push({ pathname: '/hashtag', query: { tag: value } }, `/hashtag/${value}`);
  };

  return (
    <div>
      <Menu mode="horizontal">
        <Menu.Item key="home"><Link href="/">노드버드</Link></Menu.Item>
        <Menu.Item key="profile"><Link href="/profile">프로필</Link></Menu.Item>
        <Menu.Item key="mail">
          <Input.Search
            enterButton
            style={{ verticalAlign: 'middle' }}
            onSearch={onSearch}
          />
        </Menu.Item>
      </Menu>
      <Row gutter={8}>
        <Col xs={24} md={6}>
          {me
            ? <UserProfile />
            : <LoginForm />}
        </Col>
        <Col xs={24} md={12}>
          {children}
        </Col>
        <Col xs={24} md={6}>
          <a target="_blank" rel="noopener noreferrer" href="https://www.zerocho.com">Made by ZeroCho</a>
        </Col>
      </Row>
    </div>
  );
};

export default AppLayout;
