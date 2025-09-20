import { FormUtils } from '@/utils/form-utils';
import { Component, input } from '@angular/core';
import { AbstractControl, ValidationErrors } from '@angular/forms';

@Component({
  selector: 'form-erro-label',
  imports: [],
  templateUrl: './form-erro-label.component.html',
})
export class FormErroLabelComponent {

  control = input.required<AbstractControl>()

  get errorMessage() {
    const errors: ValidationErrors = this.control().errors || {};
    return this.control().touched && Object.keys(errors).length > 0 ? FormUtils.getTextError(errors) : null

  }

}
