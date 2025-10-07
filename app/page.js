import React from 'react';
import { Tabs, Collapse, Flex } from 'antd';

const { Panel } = Collapse;

const faq1Answer = (
  <p>
    Ant Design is a popular UI (User Interface) design language and React component library, especially for building enterprise-level web applications.
  </p>
);

const faq2Answer = (
  <p>
    To provide a collection of ready-to-use high-quality UI components (such as buttons, forms, tables, etc.) to accelerate the development of consistent and engaging user interfaces.
  </p>
);

const helpCollapseItems = [
  {
    key: 'faq-1',
    label: 'What is Ant Design?',
    children: faq1Answer,
  },
  {
    key: 'faq-2',
    label: 'What is the function of Ant Design?',
    children: faq2Answer,
  },
];

const tabItems = [
  {
    key: 'profile',
    label: 'Profile',
    children: (
      <Flex vertical gap="small">
        <h3>This is the profile page.</h3>
      </Flex>
    ),
  },
  {
    key: 'settings',
    label: 'Settings',
    children: (
      <Flex vertical gap="small">
        <h3>This is the settings page.</h3>
      </Flex>
    ),
  },
  {
    key: 'help',
    label: 'Help',
    children: (
      <Flex vertical gap="middle">
        <h3>Frequently Asked Question (FAQ)</h3>
        <Collapse accordion items={helpCollapseItems} defaultActiveKey={['faq-1']} />
      </Flex>
    ),
  },
];

export default function TabbedHelp() {
  return (
    <div style={{ padding: '24px', maxWidth: '800px', margin: '0 auto' }}>
      <Tabs
        defaultActiveKey="profile" 
        type="line"
        size="large"
        items={tabItems}
      />
    </div>
  );
};