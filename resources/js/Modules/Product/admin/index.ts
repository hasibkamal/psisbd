// Admin exports
export { default as AdminProductsIndex } from './pages/products/Index';
export { default as AdminProductsCreate } from './pages/products/Create';
export { default as AdminProductsEdit } from './pages/products/Edit';
export { default as AdminProductsShow } from './pages/products/Show';
export { ProductCreateForm } from './components/products/ProductCreateForm';
export { ProductDetail } from './components/products/ProductDetail';
export { ProductEditForm } from './components/products/ProductEditForm';
export { default as AdminConsultationsIndex } from './pages/consultations/Index';
export { default as AdminConsultationsCreate } from './pages/consultations/Create';
export { default as AdminConsultationsEdit } from './pages/consultations/Edit';
export { default as AdminConsultationsShow } from './pages/consultations/Show';
export { ConsultationForm } from './components/consultations/ConsultationForm';
export { ConsultationDetail } from './components/consultations/ConsultationDetail';
export { default as AdminServicesIndex } from './pages/services/Index';
export { default as AdminServicesCreate } from './pages/services/Create';
export { default as AdminServicesEdit } from './pages/services/Edit';
export { default as AdminServicesShow } from './pages/services/Show';
export { ServiceForm } from './components/services/ServiceForm';
export { ServiceDetail } from './components/services/ServiceDetail';

// Type exports
export type * from './types/products/product';
export type * from './types/consultations/consultation';
export type * from './types/services/service';
