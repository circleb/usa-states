var UsaStates = (function () {
    function UsaStates(configuration) {
        this._states = [
            {
                name: "Alabama",
                abbreviation: "AL",
                flag: "flags/AL.svg",
                territory: false,
                capital: "Montgomery",
                contiguous: true
            },
            {
                name: "Alaska",
                abbreviation: "AK",
                flag: "flags/AK.svg",
                territory: false,
                capital: "Juneau",
                contiguous: false
            },
            {
                name: "American Samoa",
                abbreviation: "AS",
                flag: "flags/AS.svg",
                territory: true,
                capital: "Pago Pago",
                contiguous: false
            },
            {
                name: "Arizona",
                abbreviation: "AZ",
                flag: "flags/AZ.svg",
                territory: false,
                capital: "Phoenix",
                contiguous: true
            },
            {
                name: "Arkansas",
                abbreviation: "AR",
                flag: "flags/AR.svg",
                territory: false,
                capital: "Little Rock",
                contiguous: true
            },
            {
                name: "California",
                abbreviation: "CA",
                flag: "flags/CA.svg",
                territory: false,
                capital: "Sacramento",
                contiguous: true
            },
            {
                name: "Colorado",
                abbreviation: "CO",
                flag: "flags/CO.svg",
                territory: false,
                capital: "Denver",
                contiguous: true
            },
            {
                name: "Connecticut",
                abbreviation: "CT",
                flag: "flags/CT.svg",
                territory: false,
                capital: "Hartford",
                contiguous: true
            },
            {
                name: "Delaware",
                abbreviation: "DE",
                flag: "flags/DE.svg",
                territory: false,
                capital: "Dover",
                contiguous: true
            },
            {
                name: "District Of Columbia",
                abbreviation: "DC",
                flag: "flags/DC.svg",
                territory: false,
                capital: "",
                contiguous: true
            },
            {
                name: "Federated States Of Micronesia",
                abbreviation: "FM",
                flag: "flags/FM.svg",
                territory: true,
                capital: "Palikir",
                contiguous: false
            },
            {
                name: "Florida",
                abbreviation: "FL",
                flag: "flags/FL.svg",
                territory: false,
                capital: "Tallahassee",
                contiguous: true
            },
            {
                name: "Georgia",
                abbreviation: "GA",
                flag: "flags/GA.svg",
                territory: false,
                capital: "Atlanta",
                contiguous: true
            },
            {
                name: "Guam",
                abbreviation: "GU",
                flag: "flags/GU.svg",
                territory: true,
                capital: "Hagåtña",
                contiguous: false
            },
            {
                name: "Hawaii",
                abbreviation: "HI",
                flag: "flags/HI.svg",
                territory: false,
                capital: "Honolulu",
                contiguous: false
            },
            {
                name: "Idaho",
                abbreviation: "ID",
                flag: "flags/ID.svg",
                territory: false,
                capital: "Boise",
                contiguous: true
            },
            {
                name: "Illinois",
                abbreviation: "IL",
                flag: "flags/IL.svg",
                territory: false,
                capital: "Springfield",
                contiguous: true
            },
            {
                name: "Indiana",
                abbreviation: "IN",
                flag: "flags/IN.svg",
                territory: false,
                capital: "Indianapolis",
                contiguous: true
            },
            {
                name: "Iowa",
                abbreviation: "IA",
                flag: "flags/IA.svg",
                territory: false,
                capital: "Des Moines",
                contiguous: true
            },
            {
                name: "Kansas",
                abbreviation: "KS",
                flag: "flags/KS.svg",
                territory: false,
                capital: "Topeka",
                contiguous: true
            },
            {
                name: "Kentucky",
                abbreviation: "KY",
                flag: "flags/KY.svg",
                territory: false,
                capital: "Frankfort",
                contiguous: true
            },
            {
                name: "Louisiana",
                abbreviation: "LA",
                flag: "flags/LA.svg",
                territory: false,
                capital: "Baton Rouge",
                contiguous: true
            },
            {
                name: "Maine",
                abbreviation: "ME",
                flag: "flags/ME.svg",
                territory: false,
                capital: "Augusta",
                contiguous: true
            },
            {
                name: "Marshall Islands",
                abbreviation: "MH",
                flag: "flags/MH.svg",
                territory: true,
                capital: "Majuro",
                contiguous: false
            },
            {
                name: "Maryland",
                abbreviation: "MD",
                flag: "flags/MD.svg",
                territory: false,
                capital: "Annapolis",
                contiguous: true
            },
            {
                name: "Massachusetts",
                abbreviation: "MA",
                flag: "flags/MA.svg",
                territory: false,
                capital: "Boston",
                contiguous: true
            },
            {
                name: "Michigan",
                abbreviation: "MI",
                flag: "flags/MI.svg",
                territory: false,
                capital: "Lansing",
                contiguous: true
            },
            {
                name: "Minnesota",
                abbreviation: "MN",
                flag: "flags/MN.svg",
                territory: false,
                capital: "Saint Paul",
                contiguous: true
            },
            {
                name: "Mississippi",
                abbreviation: "MS",
                flag: "flags/MS.svg",
                territory: false,
                capital: "Jackson",
                contiguous: true
            },
            {
                name: "Missouri",
                abbreviation: "MO",
                flag: "flags/MO.svg",
                territory: false,
                capital: "Jefferson City",
                contiguous: true
            },
            {
                name: "Montana",
                abbreviation: "MT",
                flag: "flags/MT.svg",
                territory: false,
                capital: "Helena",
                contiguous: true
            },
            {
                name: "Nebraska",
                abbreviation: "NE",
                flag: "flags/NE.svg",
                territory: false,
                capital: "Lincoln",
                contiguous: true
            },
            {
                name: "Nevada",
                abbreviation: "NV",
                flag: "flags/NV.svg",
                territory: false,
                capital: "Carson City",
                contiguous: true
            },
            {
                name: "New Hampshire",
                abbreviation: "NH",
                flag: "flags/NH.svg",
                territory: false,
                capital: "Concord",
                contiguous: true
            },
            {
                name: "New Jersey",
                abbreviation: "NJ",
                flag: "flags/NJ.svg",
                territory: false,
                capital: "Trenton",
                contiguous: true
            },
            {
                name: "New Mexico",
                abbreviation: "NM",
                flag: "flags/NM.svg",
                territory: false,
                capital: "Santa Fe",
                contiguous: true
            },
            {
                name: "New York",
                abbreviation: "NY",
                flag: "flags/NY.svg",
                territory: false,
                capital: "Albany",
                contiguous: true
            },
            {
                name: "North Carolina",
                abbreviation: "NC",
                flag: "flags/NC.svg",
                territory: false,
                capital: "Raleigh",
                contiguous: true
            },
            {
                name: "North Dakota",
                abbreviation: "ND",
                flag: "flags/ND.svg",
                territory: false,
                capital: "Bismarck",
                contiguous: true
            },
            {
                name: "Northern Mariana Islands",
                abbreviation: "MP",
                flag: "flags/MP.svg",
                territory: true,
                capital: "Saipan",
                contiguous: false
            },
            {
                name: "Ohio",
                abbreviation: "OH",
                flag: "flags/OH.svg",
                territory: false,
                capital: "Columbus",
                contiguous: true
            },
            {
                name: "Oklahoma",
                abbreviation: "OK",
                flag: "flags/OK.svg",
                territory: false,
                capital: "Oklahoma City",
                contiguous: true
            },
            {
                name: "Oregon",
                abbreviation: "OR",
                flag: "flags/OR.svg",
                territory: false,
                capital: "Salem",
                contiguous: true
            },
            {
                name: "Palau",
                abbreviation: "PW",
                flag: "flags/PW.svg",
                territory: true,
                capital: "Ngerulmud",
                contiguous: false
            },
            {
                name: "Pennsylvania",
                abbreviation: "PA",
                flag: "flags/PA.svg",
                territory: false,
                capital: "Harrisburg",
                contiguous: true
            },
            {
                name: "Puerto Rico",
                abbreviation: "PR",
                flag: "flags/PR.svg",
                territory: true,
                capital: "San Juan",
                contiguous: false
            },
            {
                name: "Rhode Island",
                abbreviation: "RI",
                flag: "flags/RI.svg",
                territory: false,
                capital: "Providence",
                contiguous: true
            },
            {
                name: "South Carolina",
                abbreviation: "SC",
                flag: "flags/SC.svg",
                territory: false,
                capital: "Columbia",
                contiguous: true
            },
            {
                name: "South Dakota",
                abbreviation: "SD",
                flag: "flags/SD.svg",
                territory: false,
                capital: "Pierre",
                contiguous: true
            },
            {
                name: "Tennessee",
                abbreviation: "TN",
                flag: "flags/TN.svg",
                territory: false,
                capital: "Nashville",
                contiguous: true
            },
            {
                name: "Texas",
                abbreviation: "TX",
                flag: "flags/TX.svg",
                territory: false,
                capital: "Austin",
                contiguous: true
            },
            {
                name: "Utah",
                abbreviation: "UT",
                flag: "flags/UT.svg",
                territory: false,
                capital: "Salt Lake City",
                contiguous: true
            },
            {
                name: "Vermont",
                abbreviation: "VT",
                flag: "flags/VT.svg",
                territory: false,
                capital: "Montpelier",
                contiguous: true
            },
            {
                name: "Virgin Islands",
                abbreviation: "VI",
                flag: "flags/VI.svg",
                territory: true,
                capital: "Charlotte Amalie",
                contiguous: false
            },
            {
                name: "Virginia",
                abbreviation: "VA",
                flag: "flags/VA.svg",
                territory: false,
                capital: "Richmond",
                contiguous: true
            },
            {
                name: "Washington",
                abbreviation: "WA",
                flag: "flags/WA.svg",
                territory: false,
                capital: "Olympia",
                contiguous: true
            },
            {
                name: "West Virginia",
                abbreviation: "WV",
                flag: "flags/WV.svg",
                territory: false,
                capital: "Charleston",
                contiguous: true
            },
            {
                name: "Wisconsin",
                abbreviation: "WI",
                flag: "flags/WI.svg",
                territory: false,
                capital: "Madison",
                contiguous: true
            },
            {
                name: "Wyoming",
                abbreviation: "WY",
                flag: "flags/WY.svg",
                territory: false,
                capital: "Cheyenne",
                contiguous: true
            }
        ];
        this.selectorAliases = {
            abbreviation: ['a', 'abbreviations', 'abbr'],
            name: ['names', 'state', 'states', 's', 'n'],
            capital: ['c', 'cap', 'capitals'],
            flag: ['f', 'flags', 'svg']
        };
        this.defaultFormat = {
            abbreviation: 'name'
        };
        this.defaultSelector = 'abbreviation';
        this.defaultConfig = {
            contiguousOnly: false,
            includeTerritories: false,
            exclude: [],
            ignoreCharacter: '$'
        };
        this.config = this.defaultConfig;
        if (configuration) {
            for (var key in this.config) {
                if (typeof configuration[key] !== 'undefined') {
                    this.config[key] = configuration[key];
                }
            }
        }
        this.aliasKeys = Object.keys(this.selectorAliases);
        this.states = this.generateStates();
    }
    UsaStates.prototype.generateStates = function () {
        var states = [];
        for (var _i = 0, _a = this._states; _i < _a.length; _i++) {
            var state = _a[_i];
            if (!((this.config.contiguousOnly && !state.contiguous) || (!this.config.includeTerritories && state.territory))) {
                if (!(this.config.exclude &&
                    (this.config.exclude.indexOf(state.abbreviation) >= 0 ||
                        this.config.exclude.indexOf(state.name) >= 0 ||
                        this.config.exclude.indexOf(state.capital) >= 0))) {
                    states.push(state);
                }
            }
        }
        return states;
    };
    UsaStates.prototype.arrayOf = function (selector) {
        var select = selector ? this.findSelector(selector) : this.defaultSelector;
        if (!select)
            throw new Error('Invalid selector used: ' + selector);
        var states = [];
        for (var _i = 0, _a = this.states; _i < _a.length; _i++) {
            var state = _a[_i];
            states.push(state[select]);
        }
        return states;
    };
    UsaStates.prototype.format = function (customFormat) {
        var states = [];
        var _format = customFormat ? this.normalizeFormat(customFormat) : this.defaultFormat;
        for (var _i = 0, _a = this.states; _i < _a.length; _i++) {
            var state = _a[_i];
            var formattedState = {};
            for (var key in _format) {
                var checkedKey = this.findSelector(key);
                var checkedValue = this.findSelector(_format[key]);
                if (!checkedKey && key[0] === this.config.ignoreCharacter)
                    key = key.substr(1);
                if (!checkedValue && _format[key][0] === this.config.ignoreCharacter)
                    _format[key] = _format[key].substr(1);
                formattedState[checkedKey ? state[checkedKey] : key] = checkedValue ? state[checkedValue] : _format[key];
            }
            states.push(formattedState);
        }
        return states;
    };
    UsaStates.prototype.normalizeFormat = function (format) {
        var _format = {};
        for (var key in format) {
            var checkedKey = this.findSelector(key);
            var checkedValue = this.findSelector(format[key]);
            _format[checkedKey ? checkedKey : key] = checkedValue ? checkedValue : format[key];
        }
        return _format;
    };
    UsaStates.prototype.findSelector = function (selector) {
        var select = selector.toLowerCase();
        if (this.aliasKeys.indexOf(select) >= 0) {
            return select;
        }
        for (var _i = 0, _a = this.aliasKeys; _i < _a.length; _i++) {
            var key = _a[_i];
            if (this.selectorAliases[key].indexOf(select) >= 0) {
                return key;
            }
        }
        return null;
    };
    return UsaStates;
}());
exports.UsaStates = UsaStates;
