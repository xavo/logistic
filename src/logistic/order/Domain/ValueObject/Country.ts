import {
    CountryEnum,
    Country as CountryValueObject,
} from '@shared/Domain/ValueObject/Country';

export class Country extends CountryValueObject {
    isEurope(): boolean {
        return (
            this.value === CountryEnum.ES ||
            this.value === CountryEnum.FR ||
            this.value === CountryEnum.DE ||
            this.value === CountryEnum.IT ||
            this.value === CountryEnum.PT ||
            this.value === CountryEnum.NL ||
            this.value === CountryEnum.BE ||
            this.value === CountryEnum.LU ||
            this.value === CountryEnum.CH ||
            this.value === CountryEnum.AT ||
            this.value === CountryEnum.SE ||
            this.value === CountryEnum.NO ||
            this.value === CountryEnum.DK ||
            this.value === CountryEnum.FI ||
            this.value === CountryEnum.EE ||
            this.value === CountryEnum.LV ||
            this.value === CountryEnum.LT ||
            this.value === CountryEnum.PL ||
            this.value === CountryEnum.CZ ||
            this.value === CountryEnum.SK ||
            this.value === CountryEnum.HU ||
            this.value === CountryEnum.RO ||
            this.value === CountryEnum.BG ||
            this.value === CountryEnum.HR ||
            this.value === CountryEnum.SI ||
            this.value === CountryEnum.IE ||
            this.value === CountryEnum.GB ||
            this.value === CountryEnum.GR ||
            this.value === CountryEnum.CY ||
            this.value === CountryEnum.MT
        );
    }
}
