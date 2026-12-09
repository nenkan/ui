import Header from '#/ui/header';
import '@nenkan/css/header.scss';

export default {
  title: 'Header',
  component: Header,
  args: {
    className: '',
    children: 'Title',
  },
};

export const HeaderExample = {};
