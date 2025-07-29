'use client';

import type React from 'react';
import { Navbar } from '@/modules/Navbar';
import Layout from '@/shared/ui/Layout';

const AuthTemplate = ({ children }: { children: React.ReactNode }) => {
  return <Layout navbar={<Navbar />}>{children}</Layout>;
};

export default AuthTemplate;
