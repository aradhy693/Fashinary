// utils/validationSchemas.js
import * as Yup from 'yup';

export const postSchema = Yup.object().shape({
  caption: Yup.string()
    .required('Caption is required')
    .max(2200, 'Caption too long'),
  image: Yup.mixed()
    .required('Image is required')
});

export const profileSchema = Yup.object().shape({
  fullName: Yup.string().required('Required'),
  bio: Yup.string().max(500, 'Bio too long'),
  location: Yup.string().max(100),
});