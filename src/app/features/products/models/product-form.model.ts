import { FormControl } from "@angular/forms";

export interface ProductFormModel {
  id: FormControl<string>;
  name: FormControl<string>;
  description: FormControl<string>;
  logo: FormControl<string>;
  releaseDate: FormControl<string>;
  revisionDate: FormControl<string>;
}