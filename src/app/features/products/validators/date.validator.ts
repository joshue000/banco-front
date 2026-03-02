import { AbstractControl, ValidatorFn } from "@angular/forms";

// [DP-STRATEGY] Strategy Pattern - Custom validation strategies
// [DP-FACTORY] Factory Pattern - Factory methods that create validators
export class DateValidators {
  static futureOrToday(): ValidatorFn {
    return (control: AbstractControl) => {
      if (!control.value) return null;
      const today = new Date().toISOString().split('T')[0];
      return control.value >= today ? null : { invalidReleaseDate: true };
    };
  }

  static exactlyOneYearAfter(releaseDateControlName: string, revisionControlName: string): ValidatorFn {
    return (group: AbstractControl) => {
      const releaseControl = group.get(releaseDateControlName);
      const revisionControl = group.get(revisionControlName);

      if (!releaseControl || !revisionControl) return null;

      const release = releaseControl.value as string;
      const revision = revisionControl.value as string;

      if (!release || !revision) return null;

      const [year, month, day] = release.split('-').map(Number);
      const expectedRevision = `${year + 1}-${String(month).padStart(2,'0')}-${String(day).padStart(2,'0')}`;

      let errors: any = null;
      if (revision < release) {
        errors = { ...errors, beforeRelease: true };
      }

      if (revision !== expectedRevision) {
        errors = { ...errors, notOneYearAfter: true };
      }

      revisionControl.setErrors(errors);

      return null;
    };
  }
}