const chai = require('chai');
let assert = chai.assert;
const ConvertHandler = require('../controllers/convertHandler.js');

let convertHandler = new ConvertHandler();

suite('Unit Tests', function(){

  suite('Function convertHandler.getNum(input)', function() {
    
    test('Whole number input', function() {
      let input = '32L';
      assert.equal(convertHandler.getNum(input), 32);
    });
    
    test('Decimal number input', function() {
      let input = '3.1mi';
      assert.equal(convertHandler.getNum(input), 3.1);
    });
    
    test('Fractional input', function() {
      let input = '1/2km';
      assert.equal(convertHandler.getNum(input), 0.5);
    });
    
    test('Fractional input with a decimal', function() {
      let input = '5.4/3lbs';
      assert.equal(convertHandler.getNum(input), 5.4/3);
    });
    
    test('Invalid input (double fraction)', function() {
      let input = '3/2/3kg';
      assert.equal(convertHandler.getNum(input), 'invalid number');
    });
    
    test('No numerical input', function() {
      let input = 'kg';
      assert.equal(convertHandler.getNum(input), 1);
    });
    
  });
  
  suite('Function convertHandler.getUnit(input)', function() {
    
    test('For each valid unit input', function() {
      let input = ['gal','l','mi','km','lbs','kg','GAL','L','MI','KM','LBS','KG'];
      let output = ['gal','L','mi','km','lbs','kg','gal','L','mi','km','lbs','kg'];
      input.forEach(function(ele, index) {
        assert.equal(convertHandler.getUnit(ele), output[index]);
      });
    });
    
    test('Invalid input unit', function() {
      assert.equal(convertHandler.getUnit('32g'), 'invalid unit');
    });
    
  });
  
  suite('Function convertHandler.getReturnUnit(initUnit)', function() {
    
    test('For each valid unit input', function() {
      let input = ['gal','L','mi','km','lbs','kg'];
      let expect = ['L','gal','km','mi','kg','lbs'];
      input.forEach(function(ele, index) {
        assert.equal(convertHandler.getReturnUnit(ele), expect[index]);
      });
    });
    
  });  
  
  suite('Function convertHandler.spellOutUnit(unit)', function() {
    
    test('For each valid unit input', function() {
      let input = ['gal','L','mi','km','lbs','kg'];
      let expect = ['gallons','liters','miles','kilometers','pounds','kilograms'];
      input.forEach(function(ele, index) {
        assert.equal(convertHandler.spellOutUnit(ele), expect[index]);
      });
    });
    
  });
  
  suite('Function convertHandler.convert(num, unit)', function() {
    
    test('Gal to L', function() {
      let input = [5, 'gal'];
      let expected = 18.9271;
      assert.approximately(convertHandler.convert(input[0],input[1]), expected, 0.1);
    });
    
    test('L to Gal', function() {
      let input = [5, 'L'];
      let expected = 1.32086;
      assert.approximately(convertHandler.convert(input[0],input[1]), expected, 0.1);
    });
    
    test('Mi to Km', function() {
      let input = [5, 'mi'];
      let expected = 8.0467;
      assert.approximately(convertHandler.convert(input[0],input[1]), expected, 0.1);
    });
    
    test('Km to Mi', function() {
      let input = [5, 'km'];
      let expected = 3.10686;
      assert.approximately(convertHandler.convert(input[0],input[1]), expected, 0.1);
    });
    
    test('Lbs to Kg', function() {
      let input = [5, 'lbs'];
      let expected = 2.26796;
      assert.approximately(convertHandler.convert(input[0],input[1]), expected, 0.1);
    });
    
    test('Kg to Lbs', function() {
      let input = [5, 'kg'];
      let expected = 11.02312;
      assert.approximately(convertHandler.convert(input[0],input[1]), expected, 0.1);
    });
    
  });

});