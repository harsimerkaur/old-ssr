import React from 'react';
import Loadable from 'react-loadable';
import { defaultFirebase } from '../firebase';

const InputTextField = Loadable({
  loader: () =>
    import(/* webpackChunkName: "inputfield" */ './formFields/InputTextField'),
  loading: () => null,
  modules: ['./formFields/InputTextField'],
  webpack: () => [require.resolveWeak('./formFields/InputTextField')],
});

const TextAreaField = Loadable({
  loader: () =>
    import(
      /* webpackChunkName: "textareafield" */ './formFields/TextAreaField'
    ),
  loading: () => null,
  modules: ['./formFields/TextAreaField'],
  webpack: () => [require.resolveWeak('./formFields/TextAreaField')],
});

const DropdownSelect = Loadable({
  loader: () =>
    import(/* webpackChunkName: "dropdown" */ './formFields/DropdownSelect'),
  loading: () => null,
  modules: ['./formFields/DropdownSelect'],
  webpack: () => [require.resolveWeak('./formFields/DropdownSelect')],
});

const Checkbox = Loadable({
  loader: () =>
    import(/* webpackChunkName: "checkbox" */ './formFields/CheckBox'),
  loading: () => null,
  modules: ['./formFields/CheckBox'],
  webpack: () => [require.resolveWeak('./formFields/CheckBox')],
});

const GenericFormField = ({ form, _handleChange }) => {
  let fieldToRender = <div></div>;
  switch (form.input_type) {
    case 'text': {
      fieldToRender = (
        <InputTextField
          name={form.name}
          display_name={form.display_name}
          required={form.required}
          key={form.display_name}
          _handleChange={_handleChange}
          _default={form.default}
        />
      );
      break;
    }
    case 'text_big': {
      fieldToRender = (
        <TextAreaField
          name={form.name}
          display_name={form.display_name}
          required={form.required}
          key={form.display_name}
          _handleChange={_handleChange}
          _default={form.default}
        />
      );
      break;
    }
    case 'big_text': {
      fieldToRender = (
        <TextAreaField
          name={form.name}
          display_name={form.display_name}
          required={form.required}
          key={form.display_name}
          _handleChange={_handleChange}
          _default={form.default}
        />
      );
      break;
    }
    case 'dropdown': {
      fieldToRender = (
        <DropdownSelect
          name={form.name}
          display_name={form.display_name}
          required={form.required}
          val={form.values}
          key={form.display_name}
          _handleChange={_handleChange}
          _default={form.default}
        />
      );
      break;
    }
    case 'multiple_dropdown': {
      fieldToRender = (
        <DropdownSelect
          key={form.display_name}
          name={form.name}
          display_name={form.display_name}
          required={form.required}
          val={form.values}
          _handleChange={_handleChange}
          _default={form.default}
          multipleSelect={true}
        />
      );

      break;
    }
    case 'radio': {
      fieldToRender = (
        <Checkbox
          name={form.name}
          display_name={form.display_name}
          required={form.required}
          key={form.display_name}
          _handleChange={_handleChange}
          _default={form.default}
        />
      );
      break;
    }
  }
  // if (form.input_type === 'text') {
  //   return (
  //     <InputTextField
  //       name={form.name}
  //       display_name={form.display_name}
  //       required={form.required}
  //       key={form.display_name}
  //       _handleChange={_handleChange}
  //       _default={form.default}
  //     />
  //   );
  // }
  // if (form.input_type === 'text_big') {
  //   return (
  //     <TextAreaField
  //       name={form.name}
  //       display_name={form.display_name}
  //       required={form.required}
  //       key={form.display_name}
  //       _handleChange={_handleChange}
  //       _default={form.default}
  //     />
  //   );
  // }
  // if (form.input_type === 'big_text') {
  //   return (
  //     <TextAreaField
  //       name={form.name}
  //       display_name={form.display_name}
  //       required={form.required}
  //       key={form.display_name}
  //       _handleChange={_handleChange}
  //       _default={form.default}
  //     />
  //   );
  // }
  // if (form.input_type === 'dropdown') {
  //   return (
  //     <DropdownSelect
  //       name={form.name}
  //       display_name={form.display_name}
  //       required={form.required}
  //       val={form.values}
  //       key={form.display_name}
  //       _handleChange={_handleChange}
  //       _default={form.default}
  //     />
  //   );
  // }
  // if (form.input_type === 'multiple_dropdown') {
  //   return (
  //     <DropdownSelect
  //       key={form.display_name}
  //       name={form.name}
  //       display_name={form.display_name}
  //       required={form.required}
  //       val={form.values}
  //       _handleChange={_handleChange}
  //       _default={form.default}
  //       multipleSelect={true}
  //     />
  //   );
  // }
  // if (form.input_type === 'radio') {
  //   return (
  //     <Checkbox
  //       name={form.name}
  //       display_name={form.display_name}
  //       required={form.required}
  //       key={form.display_name}
  //       _handleChange={_handleChange}
  //       _default={form.default}
  //     />
  //   );
  // }
  return fieldToRender;
};

export default GenericFormField;
