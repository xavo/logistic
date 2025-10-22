import {EnumValueObject} from './EnumValueObject';

export enum CountryEnum {
    // Europa
    ES = 'ES', // España
    FR = 'FR', // Francia
    DE = 'DE', // Alemania
    IT = 'IT', // Italia
    PT = 'PT', // Portugal
    NL = 'NL', // Países Bajos
    BE = 'BE', // Bélgica
    LU = 'LU', // Luxemburgo
    CH = 'CH', // Suiza
    AT = 'AT', // Austria
    SE = 'SE', // Suecia
    NO = 'NO', // Noruega
    DK = 'DK', // Dinamarca
    FI = 'FI', // Finlandia
    EE = 'EE', // Estonia
    LV = 'LV', // Letonia
    LT = 'LT', // Lituania
    PL = 'PL', // Polonia
    CZ = 'CZ', // República Checa
    SK = 'SK', // Eslovaquia
    HU = 'HU', // Hungría
    RO = 'RO', // Rumania
    BG = 'BG', // Bulgaria
    HR = 'HR', // Croacia
    SI = 'SI', // Eslovenia
    IE = 'IE', // Irlanda
    GB = 'GB', // Reino Unido
    GR = 'GR', // Grecia
    CY = 'CY', // Chipre
    MT = 'MT', // Malta

    // América del Norte
    US = 'US', // Estados Unidos
    CA = 'CA', // Canadá
    MX = 'MX', // México

    // América del Sur
    BR = 'BR', // Brasil
    AR = 'AR', // Argentina
    CL = 'CL', // Chile
    CO = 'CO', // Colombia
    PE = 'PE', // Perú
    VE = 'VE', // Venezuela
    UY = 'UY', // Uruguay
    PY = 'PY', // Paraguay
    BO = 'BO', // Bolivia
    EC = 'EC', // Ecuador
    GY = 'GY', // Guyana
    SR = 'SR', // Surinam

    // Asia
    CN = 'CN', // China
    JP = 'JP', // Japón
    KR = 'KR', // Corea del Sur
    IN = 'IN', // India
    TH = 'TH', // Tailandia
    SG = 'SG', // Singapur
    MY = 'MY', // Malasia
    ID = 'ID', // Indonesia
    PH = 'PH', // Filipinas
    VN = 'VN', // Vietnam
    TW = 'TW', // Taiwán
    HK = 'HK', // Hong Kong

    // Oceanía
    AU = 'AU', // Australia
    NZ = 'NZ', // Nueva Zelanda

    // África
    ZA = 'ZA', // Sudáfrica
    EG = 'EG', // Egipto
    NG = 'NG', // Nigeria
    KE = 'KE', // Kenia
    MA = 'MA', // Marruecos

    // Oriente Medio
    AE = 'AE', // Emiratos Árabes Unidos
    SA = 'SA', // Arabia Saudí
    IL = 'IL', // Israel
    TR = 'TR', // Turquía
}
export class Country extends EnumValueObject<CountryEnum> {
    constructor(value: string) {
        super(value as CountryEnum, Object.values(CountryEnum));
    }
}
