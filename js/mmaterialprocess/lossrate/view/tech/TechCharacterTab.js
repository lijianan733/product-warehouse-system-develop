/**
 * Created by nan on 2021/6/21
 */
Ext.Loader.syncRequire([
    'CGP.mmaterialprocess.lossrate.view.tech.TechRtObjectCharacterGrid',
    'CGP.mmaterialprocess.lossrate.view.tech.TechCharacterGrid',
    'CGP.mmaterialprocess.lossrate.view.tech.TechTypeCharacterGrid'
])
Ext.define('CGP.mmaterialprocess.lossrate.view.tech.TechCharacterTab', {
    extend: 'Ext.tab.Panel',
    alias: 'widget.techcharactertab',
    rawData: null,
    readOnly: false,
    getValue: function () {
        var me = this;
        var result = {
            techCharacters: [],
        };
        for (var i = 0; i < me.items.items.length; i++) {
            var item = me.items.items[i];
            var data = item.getValue();
            if (!Ext.isEmpty(data)) {
                result.techCharacters = result.techCharacters.concat(data);
            }
        }
        return result;
    },
    setValue: function (data) {
        var me = this;
        me.rawData = data.techCharacters;
        var techRtObjectCharacterGridData = [];
        var techCharacterGridData = [];
        var techTypeCharacterGridData = [];
        var techRtObjectCharacterGrid = me.getComponent('techRtObjectCharacterGrid');
        var techCharacterGrid = me.getComponent('techCharacterGrid');
        var techTypeCharacterGrid = me.getComponent('techTypeCharacterGrid');
        for (var i = 0; i < me.rawData.length; i++) {
            var item = me.rawData[i];
            if (item.clazz == 'com.qpp.qris.eds.domain.dbom.characters.LiteralTechCharacter') {
                techCharacterGridData.push(item);
            } else if (item.clazz == 'com.qpp.qris.eds.domain.dbom.characters.TechRtObjectCharacter') {
                techRtObjectCharacterGridData.push(item);
            } else if (item.clazz == 'com.qpp.qris.eds.domain.dbom.characters.LiteralTechTypeCharacter') {
                techTypeCharacterGridData.push(item);
            }
        }
        techRtObjectCharacterGrid.setValue(techRtObjectCharacterGridData);
        techCharacterGrid.setValue(techCharacterGridData);
        techTypeCharacterGrid.setValue(techTypeCharacterGridData);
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
                xtype: 'techcharactergrid',
                itemId: 'techCharacterGrid',
                isReadOnly: me.readOnly,
                title: i18n.getKey('technology') + i18n.getKey('character')
            },
            {
                xtype: 'techtypecharactergrid',
                itemId: 'techTypeCharacterGrid',
                isReadOnly: me.readOnly,
                title: i18n.getKey('techType') + i18n.getKey('character')
            },
            {
                xtype: 'techrtobjectcharactergrid',
                itemId: 'techRtObjectCharacterGrid',
                isReadOnly: me.readOnly,
                title: i18n.getKey('technology') + i18n.getKey('RtObject') + i18n.getKey('character')
            },

        ];
        me.callParent();
    }
})