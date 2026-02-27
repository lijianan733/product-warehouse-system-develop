/**
 * Created by nan on 2021/6/22
 */
Ext.Loader.syncRequire([
    'CGP.mmaterialprocess.lossrate.view.process.ProcessCMYKCharacterGrid',
    'CGP.mmaterialprocess.lossrate.view.process.ProcessMaterialAttributeCharacterGrid',
    'CGP.mmaterialprocess.lossrate.view.process.ProcessMaterialCharacterGrid'
])
Ext.define('CGP.mmaterialprocess.lossrate.view.process.ProcessCharacterTab', {
    extend: 'Ext.tab.Panel',
    alias: 'widget.processcharactertab',
    rawData: null,
    getValue: function () {
        var me = this;
        var result = {
            characters: []
        };
        var materialCharacterData = {
            inputs: [{
                characters: [],
                clazz: 'com.qpp.qris.eds.domain.loss.ProcessInputDescription'
            }],
            clazz: 'com.qpp.qris.eds.domain.loss.ProcessLossInputDescription'
        };
        for (var i = 0; i < me.items.items.length; i++) {
            var item = me.items.items[i];
            var data = item.getValue();
            if (item.itemId == 'processMaterialCharacterGrid' || item.itemId == 'processMaterialAttributeCharacterGrid') {
                if (!Ext.isEmpty(data)) {
                    materialCharacterData.inputs[0].characters = materialCharacterData.inputs[0].characters.concat(data);
                }
            } else if (item.itemId == 'processCMYKCharacterGrid') {
                if (!Ext.isEmpty(data)) {
                    result.characters = result.characters.concat(data);
                }
            }
        }
        result.characters.push(materialCharacterData);
        return result;
    },
    setValue: function (data) {
        var me = this;
        var processMaterialCharacterGridData = [];
        var processMaterialAttributeCharacterGridData = [];
        var processCMYKCharacterGridData = [];
        var processMaterialCharacterGrid = me.getComponent('processMaterialCharacterGrid');
        var processMaterialAttributeCharacterGrid = me.getComponent('processMaterialAttributeCharacterGrid');
        var processCMYKCharacterGrid = me.getComponent('processCMYKCharacterGrid');
        me.rawData = {
            characters: data.characters
        };
        for (var i = 0; i < data.characters.length; i++) {
            var item = data.characters[i];
            if (item.clazz == 'com.qpp.qris.eds.domain.loss.LossCMYKImpressionDescription') {
                processCMYKCharacterGridData.push(item);
            } else if (item.clazz == 'com.qpp.qris.eds.domain.loss.ProcessLossInputDescription') {
                var characters = item.inputs[0].characters;
                for (var j = 0; j < characters.length; j++) {
                    var character = characters[j];
                    if (character.clazz == 'com.qpp.qris.eds.domain.loss.MMUPathCharacter') {
                        processMaterialCharacterGridData.push(character);
                    } else if (character.clazz == "com.qpp.qris.eds.domain.loss.MMURtObjectCharacter") {
                        processMaterialAttributeCharacterGridData.push(character);
                    }
                }
            }
        }
        processMaterialCharacterGrid.setValue(processMaterialCharacterGridData);
        processMaterialAttributeCharacterGrid.setValue(processMaterialAttributeCharacterGridData);
        processCMYKCharacterGrid.setValue(processCMYKCharacterGridData);
    },
    isValid: function () {
        var me = this;
        var isValid = true;
        for (var i = 0; i < me.items.items.length; i++) {
            var item = me.items.items[i];
            if (item.isValid() == false) {
                isValid = false;
                me.setActiveTab(item);
                break;
            }
        }
        return isValid;
    },
    initComponent: function () {
        var me = this;
        me.items = [
            {
                xtype: 'processmaterialcharactergrid',
                itemId: 'processMaterialCharacterGrid',
                title: i18n.getKey('inputMaterial') + i18n.getKey('character')
            },
            {
                xtype: 'processmaterialattributecharactergrid',
                itemId: 'processMaterialAttributeCharacterGrid',
                title: i18n.getKey('inputMaterial') + i18n.getKey('attribute') + i18n.getKey('character')
            },
            {
                xtype: 'processcmykcharactergrid',
                itemId: 'processCMYKCharacterGrid',
                title: i18n.getKey('process') + i18n.getKey('character')
            },
        ];
        me.callParent();
    }
})