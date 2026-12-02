import { Avatar, Button, Card } from 'antd';
import React, { useCallback } from 'react';
import Link from 'next/link';
import { useDispatch } from 'react-redux';
import { useAppSelector } from '../hooks/useAppSelector';
import { LOG_OUT_REQUEST } from '../reducers/user';

const UserProfile = () => {
  const { me } = useAppSelector((state) => state.user);
  const dispatch = useDispatch();

  const onLogout = useCallback(() => {
    dispatch({
      type: LOG_OUT_REQUEST,
    });
  }, []);

  return (
    <Card
      actions={[
        <Link href="/profile" prefetch key="twit">

          <div>
            짹짹
            <br />
            {me.Posts.length}
          </div>

        </Link>,
        <Link href="/profile" prefetch key="following">

          <div>
            팔로잉
            <br />
            {me.Followings.length}
          </div>

        </Link>,
        <Link href="/profile" prefetch key="follower">

          <div>
            팔로워
            <br />
            {me.Followers.length}
          </div>

        </Link>,
      ]}
    >
      <Card.Meta
        avatar={<Avatar>{me.nickname[0]}</Avatar>}
        title={me.nickname}
      />
      <Button onClick={onLogout}>로그아웃</Button>
    </Card>
  );
};

export default UserProfile;
