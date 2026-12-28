import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { MAT_FORM_FIELD_DEFAULT_OPTIONS } from '@angular/material/form-field';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    /**
     * @param appearance:'fill'|'outline' - задаем глобально стиль для полей ввода, селектов и т.д.
     * @param subscriptSizing:'fixed'|'dynamic' - место под сообщение с ошибкой 'резервируем (отступ снизу)'|'динамически'
     */
    {
      provide: MAT_FORM_FIELD_DEFAULT_OPTIONS,
      useValue: {
        appearance: 'outline',
        subscriptSizing: 'dynamic',
      }
    },
  ]
};
