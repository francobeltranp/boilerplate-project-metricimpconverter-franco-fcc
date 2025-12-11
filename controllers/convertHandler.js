function ConvertHandler() {
  
  this.getNum = function(input) {
    let result;
    
    // Find where the unit starts (first letter)
    let numString = input.match(/[^a-zA-Z]+/);
    
    if (!numString) {
      // No number provided, default to 1
      return 1;
    }
    
    numString = numString[0];
    
    // Check for double fraction (e.g., 3/2/3)
    const fractionCount = (numString.match(/\//g) || []).length;
    if (fractionCount > 1) {
      return 'invalid number';
    }
    
    // Handle fraction
    if (numString.includes('/')) {
      const parts = numString.split('/');
      const numerator = parseFloat(parts[0]);
      const denominator = parseFloat(parts[1]);
      
      if (isNaN(numerator) || isNaN(denominator) || denominator === 0) {
        return 'invalid number';
      }
      
      result = numerator / denominator;
    } else {
      // Handle decimal or whole number
      result = parseFloat(numString);
      
      if (isNaN(result)) {
        return 'invalid number';
      }
    }
    
    return result;
  };
  
  this.getUnit = function(input) {
    let result;
    
    // Extract unit (letters at the end)
    let unitMatch = input.match(/[a-zA-Z]+$/);
    
    if (!unitMatch) {
      return 'invalid unit';
    }
    
    let unit = unitMatch[0].toLowerCase();
    
    const validUnits = ['gal', 'l', 'mi', 'km', 'lbs', 'kg'];
    
    if (validUnits.includes(unit)) {
      // Return 'L' uppercase for liter, lowercase for others
      result = unit === 'l' ? 'L' : unit;
    } else {
      result = 'invalid unit';
    }
    
    return result;
  };
  
  this.getReturnUnit = function(initUnit) {
    let result;
    
    const unitMap = {
      'gal': 'L',
      'L': 'gal',
      'mi': 'km',
      'km': 'mi',
      'lbs': 'kg',
      'kg': 'lbs'
    };
    
    result = unitMap[initUnit];
    
    return result;
  };

  this.spellOutUnit = function(unit) {
    let result;
    
    const unitNames = {
      'gal': 'gallons',
      'L': 'liters',
      'mi': 'miles',
      'km': 'kilometers',
      'lbs': 'pounds',
      'kg': 'kilograms'
    };
    
    result = unitNames[unit];
    
    return result;
  };
  
  this.convert = function(initNum, initUnit) {
    const galToL = 3.78541;
    const lbsToKg = 0.453592;
    const miToKm = 1.60934;
    let result;
    
    switch(initUnit) {
      case 'gal':
        result = initNum * galToL;
        break;
      case 'L':
        result = initNum / galToL;
        break;
      case 'mi':
        result = initNum * miToKm;
        break;
      case 'km':
        result = initNum / miToKm;
        break;
      case 'lbs':
        result = initNum * lbsToKg;
        break;
      case 'kg':
        result = initNum / lbsToKg;
        break;
      default:
        result = undefined;
    }
    
    // Round to 5 decimal places
    if (result !== undefined) {
      result = Math.round(result * 100000) / 100000;
    }
    
    return result;
  };
  
  this.getString = function(initNum, initUnit, returnNum, returnUnit) {
    let result;
    
    result = `${initNum} ${this.spellOutUnit(initUnit)} converts to ${returnNum} ${this.spellOutUnit(returnUnit)}`;
    
    return result;
  };
  
}

module.exports = ConvertHandler;
