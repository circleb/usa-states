///<reference path="../typings/index.d.ts" />

interface IStateResult {
    name: string,
    abbreviation: string,
    territory: boolean,
    capital: string,
    contiguous: boolean,
    flag: string,
    statehood: number | null,
}

interface IConfiguration {
    contiguousOnly: boolean,
    includeTerritories: boolean,
    exclude: string[],
    ignoreCharacter: string
}

class UsaStates {

    private _states: IStateResult[] = [
        {
            name: "Alabama",
            abbreviation: "AL",
            flag: "flags/AL.svg",
            statehood: 1819,
            territory: false,
            capital: "Montgomery",
            contiguous: true
        },
        {
            name: "Alaska",
            abbreviation: "AK",
            flag: "flags/AK.svg",
            statehood: 1959,
            territory: false,
            capital: "Juneau",
            contiguous: false
        },
        {
            name: "American Samoa",
            abbreviation: "AS",
            flag: "flags/AS.svg",
            statehood: null,
            territory: true,
            capital: "Pago Pago",
            contiguous: false
        },
        {
            name: "Arizona",
            abbreviation: "AZ",
            flag: "flags/AZ.svg",
            statehood: 1912,
            territory: false,
            capital: "Phoenix",
            contiguous: true
        },
        {
            name: "Arkansas",
            abbreviation: "AR",
            flag: "flags/AR.svg",
            statehood: 1836,
            territory: false,
            capital: "Little Rock",
            contiguous: true
        },
        {
            name: "California",
            abbreviation: "CA",
            flag: "flags/CA.svg",
            statehood: 1850,
            territory: false,
            capital: "Sacramento",
            contiguous: true
        },
        {
            name: "Colorado",
            abbreviation: "CO",
            flag: "flags/CO.svg",
            statehood: 1876,
            territory: false,
            capital: "Denver",
            contiguous: true
        },
        {
            name: "Connecticut",
            abbreviation: "CT",
            flag: "flags/CT.svg",
            statehood: 1788,
            territory: false,
            capital: "Hartford",
            contiguous: true
        },
        {
            name: "Delaware",
            abbreviation: "DE",
            flag: "flags/DE.svg",
            statehood: 1787,
            territory: false,
            capital: "Dover",
            contiguous: true
        },
        {
            name: "District Of Columbia",
            abbreviation: "DC",
            flag: "flags/DC.svg",
            statehood: null,
            territory: false,
            capital: "",
            contiguous: true
        },
        {
            name: "Federated States Of Micronesia",
            abbreviation: "FM",
            flag: "flags/FM.svg",
            statehood: null,
            territory: true,
            capital: "Palikir",
            contiguous: false
        },
        {
            name: "Florida",
            abbreviation: "FL",
            flag: "flags/FL.svg",
            statehood: 1845,
            territory: false,
            capital: "Tallahassee",
            contiguous: true
        },
        {
            name: "Georgia",
            abbreviation: "GA",
            flag: "flags/GA.svg",
            statehood: 1788,
            territory: false,
            capital: "Atlanta",
            contiguous: true
        },
        {
            name: "Guam",
            abbreviation: "GU",
            flag: "flags/GU.svg",
            statehood: null,
            territory: true,
            capital: "Hagåtña",
            contiguous: false
        },
        {
            name: "Hawaii",
            abbreviation: "HI",
            flag: "flags/HI.svg",
            statehood: 1959,
            territory: false,
            capital: "Honolulu",
            contiguous: false
        },
        {
            name: "Idaho",
            abbreviation: "ID",
            flag: "flags/ID.svg",
            statehood: 1890,
            territory: false,
            capital: "Boise",
            contiguous: true
        },
        {
            name: "Illinois",
            abbreviation: "IL",
            flag: "flags/IL.svg",
            statehood: 1818,
            territory: false,
            capital: "Springfield",
            contiguous: true
        },
        {
            name: "Indiana",
            abbreviation: "IN",
            flag: "flags/IN.svg",
            statehood: 1816,
            territory: false,
            capital: "Indianapolis",
            contiguous: true
        },
        {
            name: "Iowa",
            abbreviation: "IA",
            flag: "flags/IA.svg",
            statehood: 1846,
            territory: false,
            capital: "Des Moines",
            contiguous: true
        },
        {
            name: "Kansas",
            abbreviation: "KS",
            flag: "flags/KS.svg",
            statehood: 1861,
            territory: false,
            capital: "Topeka",
            contiguous: true
        },
        {
            name: "Kentucky",
            abbreviation: "KY",
            flag: "flags/KY.svg",
            statehood: 1792,
            territory: false,
            capital: "Frankfort",
            contiguous: true
        },
        {
            name: "Louisiana",
            abbreviation: "LA",
            flag: "flags/LA.svg",
            statehood: 1812,
            territory: false,
            capital: "Baton Rouge",
            contiguous: true
        },
        {
            name: "Maine",
            abbreviation: "ME",
            flag: "flags/ME.svg",
            statehood: 1820,
            territory: false,
            capital: "Augusta",
            contiguous: true
        },
        {
            name: "Marshall Islands",
            abbreviation: "MH",
            flag: "flags/MH.svg",
            statehood: null,
            territory: true,
            capital: "Majuro",
            contiguous: false
        },
        {
            name: "Maryland",
            abbreviation: "MD",
            flag: "flags/MD.svg",
            statehood: 1788,
            territory: false,
            capital: "Annapolis",
            contiguous: true
        },
        {
            name: "Massachusetts",
            abbreviation: "MA",
            flag: "flags/MA.svg",
            statehood: 1788,
            territory: false,
            capital: "Boston",
            contiguous: true
        },
        {
            name: "Michigan",
            abbreviation: "MI",
            flag: "flags/MI.svg",
            statehood: 1837,
            territory: false,
            capital: "Lansing",
            contiguous: true
        },
        {
            name: "Minnesota",
            abbreviation: "MN",
            flag: "flags/MN.svg",
            statehood: 1858,
            territory: false,
            capital: "Saint Paul",
            contiguous: true
        },
        {
            name: "Mississippi",
            abbreviation: "MS",
            flag: "flags/MS.svg",
            statehood: 1817,
            territory: false,
            capital: "Jackson",
            contiguous: true
        },
        {
            name: "Missouri",
            abbreviation: "MO",
            flag: "flags/MO.svg",
            statehood: 1821,
            territory: false,
            capital: "Jefferson City",
            contiguous: true
        },
        {
            name: "Montana",
            abbreviation: "MT",
            flag: "flags/MT.svg",
            statehood: 1889,
            territory: false,
            capital: "Helena",
            contiguous: true
        },
        {
            name: "Nebraska",
            abbreviation: "NE",
            flag: "flags/NE.svg",
            statehood: 1867,
            territory: false,
            capital: "Lincoln",
            contiguous: true
        },
        {
            name: "Nevada",
            abbreviation: "NV",
            flag: "flags/NV.svg",
            statehood: 1864,
            territory: false,
            capital: "Carson City",
            contiguous: true
        },
        {
            name: "New Hampshire",
            abbreviation: "NH",
            flag: "flags/NH.svg",
            statehood: 1788,
            territory: false,
            capital: "Concord",
            contiguous: true
        },
        {
            name: "New Jersey",
            abbreviation: "NJ",
            flag: "flags/NJ.svg",
            statehood: 1787,
            territory: false,
            capital: "Trenton",
            contiguous: true
        },
        {
            name: "New Mexico",
            abbreviation: "NM",
            flag: "flags/NM.svg",
            statehood: 1912,
            territory: false,
            capital: "Santa Fe",
            contiguous: true
        },
        {
            name: "New York",
            abbreviation: "NY",
            flag: "flags/NY.svg",
            statehood: 1788,
            territory: false,
            capital: "Albany",
            contiguous: true
        },
        {
            name: "North Carolina",
            abbreviation: "NC",
            flag: "flags/NC.svg",
            statehood: 1789,
            territory: false,
            capital: "Raleigh",
            contiguous: true
        },
        {
            name: "North Dakota",
            abbreviation: "ND",
            flag: "flags/ND.svg",
            statehood: 1889,
            territory: false,
            capital: "Bismarck",
            contiguous: true
        },
        {
            name: "Northern Mariana Islands",
            abbreviation: "MP",
            flag: "flags/MP.svg",
            statehood: null,
            territory: true,
            capital: "Saipan",
            contiguous: false
        },
        {
            name: "Ohio",
            abbreviation: "OH",
            flag: "flags/OH.svg",
            statehood: 1803,
            territory: false,
            capital: "Columbus",
            contiguous: true
        },
        {
            name: "Oklahoma",
            abbreviation: "OK",
            flag: "flags/OK.svg",
            statehood: 1907,
            territory: false,
            capital: "Oklahoma City",
            contiguous: true
        },
        {
            name: "Oregon",
            abbreviation: "OR",
            flag: "flags/OR.svg",
            statehood: 1859,
            territory: false,
            capital: "Salem",
            contiguous: true
        },
        {
            name: "Palau",
            abbreviation: "PW",
            flag: "flags/PW.svg",
            statehood: null,
            territory: true,
            capital: "Ngerulmud",
            contiguous: false
        },
        {
            name: "Pennsylvania",
            abbreviation: "PA",
            flag: "flags/PA.svg",
            statehood: 1787,
            territory: false,
            capital: "Harrisburg",
            contiguous: true
        },
        {
            name: "Puerto Rico",
            abbreviation: "PR",
            flag: "flags/PR.svg",
            statehood: null,
            territory: true,
            capital: "San Juan",
            contiguous: false
        },
        {
            name: "Rhode Island",
            abbreviation: "RI",
            flag: "flags/RI.svg",
            statehood: 1790,
            territory: false,
            capital: "Providence",
            contiguous: true
        },
        {
            name: "South Carolina",
            abbreviation: "SC",
            flag: "flags/SC.svg",
            statehood: 1788,
            territory: false,
            capital: "Columbia",
            contiguous: true
        },
        {
            name: "South Dakota",
            abbreviation: "SD",
            flag: "flags/SD.svg",
            statehood: 1889,
            territory: false,
            capital: "Pierre",
            contiguous: true
        },
        {
            name: "Tennessee",
            abbreviation: "TN",
            flag: "flags/TN.svg",
            statehood: 1796,
            territory: false,
            capital: "Nashville",
            contiguous: true
        },
        {
            name: "Texas",
            abbreviation: "TX",
            flag: "flags/TX.svg",
            statehood: 1845,
            territory: false,
            capital: "Austin",
            contiguous: true
        },
        {
            name: "Utah",
            abbreviation: "UT",
            flag: "flags/UT.svg",
            statehood: 1896,
            territory: false,
            capital: "Salt Lake City",
            contiguous: true
        },
        {
            name: "Vermont",
            abbreviation: "VT",
            flag: "flags/VT.svg",
            statehood: 1791,
            territory: false,
            capital: "Montpelier",
            contiguous: true
        },
        {
            name: "Virgin Islands",
            abbreviation: "VI",
            flag: "flags/VI.svg",
            statehood: null,
            territory: true,
            capital: "Charlotte Amalie",
            contiguous: false
        },
        {
            name: "Virginia",
            abbreviation: "VA",
            flag: "flags/VA.svg",
            statehood: 1788,
            territory: false,
            capital: "Richmond",
            contiguous: true
        },
        {
            name: "Washington",
            abbreviation: "WA",
            flag: "flags/WA.svg",
            statehood: 1889,
            territory: false,
            capital: "Olympia",
            contiguous: true
        },
        {
            name: "West Virginia",
            abbreviation: "WV",
            flag: "flags/WV.svg",
            statehood: 1863,
            territory: false,
            capital: "Charleston",
            contiguous: true
        },
        {
            name: "Wisconsin",
            abbreviation: "WI",
            flag: "flags/WI.svg",
            statehood: 1848,
            territory: false,
            capital: "Madison",
            contiguous: true
        },
        {
            name: "Wyoming",
            abbreviation: "WY",
            flag: "flags/WY.svg",
            statehood: 1890,
            territory: false,
            capital: "Cheyenne",
            contiguous: true
        }
    ];

    public states: any[];

    private selectorAliases: any = {
        abbreviation: ['a', 'abbreviations', 'abbr'],
        name: ['names', 'state', 'states', 's', 'n'],
        capital: ['c', 'cap', 'capitals'],
        flag: ['f', 'flags', 'svg'],
        statehood: ['joined', 'year', 'admission', 'admitted']
    }
    private aliasKeys: string[];

    private defaultFormat: any = {
        abbreviation: 'name'
    }

    private defaultSelector: string = 'abbreviation';

    private defaultConfig: IConfiguration = {
        contiguousOnly: false,
        includeTerritories: false,
        exclude: [],
        ignoreCharacter: '$',
    }

    public config: IConfiguration;

    constructor(configuration?: IConfiguration) {
        this.config = this.defaultConfig;
        if(configuration) {
            for(let key in this.config) {
                if(typeof configuration[key] !== 'undefined') {
                    this.config[key] = configuration[key];
                }
            }
        }
        this.aliasKeys = Object.keys(this.selectorAliases); // helper
        this.states = this.generateStates();
    }

    private generateStates() {
        let states: IStateResult[] = [];
        for(let state of this._states) {
            if(!((this.config.contiguousOnly && !state.contiguous) || (!this.config.includeTerritories && state.territory))) {
                if(!(this.config.exclude && 
                    (this.config.exclude.indexOf(state.abbreviation) >= 0 || 
                    this.config.exclude.indexOf(state.name) >= 0 || 
                    this.config.exclude.indexOf(state.capital) >= 0))) {
                    states.push(state);
                }
            }
        }
        return states;
    }

    /** Retrieves states as an array of strings */
    public arrayOf(selector?: string): string[] {
        let select = selector ? this.findSelector(selector) : this.defaultSelector;
        if(!select) throw new Error('Invalid selector used: ' + selector);
        let states: string[] = [];
        for(let state of this.states) {
            states.push(state[select]);
        }
        return states;
    }

    /** Retrieves US States as an array of custom objects */
    public format(customFormat?: Object): Object[] {
        let states: Object[] = [];
        let _format: Object = customFormat ? this.normalizeFormat(customFormat) : this.defaultFormat;
        for(let state of this.states) {
            let formattedState = {};
            for(let key in _format) {
                let checkedKey = this.findSelector(key);
                let checkedValue = this.findSelector(_format[key]);
                if(!checkedKey && key[0] === this.config.ignoreCharacter) key = key.substr(1);
                if(!checkedValue && _format[key][0] === this.config.ignoreCharacter) _format[key] = _format[key].substr(1);
                formattedState[checkedKey ? state[checkedKey] : key] = checkedValue ? state[checkedValue] : _format[key];
            }
            states.push(formattedState);
        }
        return states;
    }

    /** Speeds up iteration by converting any alias keys or values to the default name */
    private normalizeFormat(format: Object): Object {
        let _format: Object = {};
        for(let key in format) {
            let checkedKey = this.findSelector(key);
            let checkedValue = this.findSelector(format[key]);
            _format[checkedKey ? checkedKey : key] = checkedValue ? checkedValue : format[key];
        }
        return _format;
    }

    private findSelector(selector: string): string | null {
        let select = selector.toLowerCase();
        if (this.aliasKeys.indexOf(select) >= 0) {
            return select
        }
        for (let key of this.aliasKeys) {
            if (this.selectorAliases[key].indexOf(select) >= 0) {
                return key;
            }
        }
        return null;
    }


}

exports.UsaStates = UsaStates;