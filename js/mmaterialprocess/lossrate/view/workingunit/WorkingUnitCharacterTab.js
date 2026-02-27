/**
 * Created by nan on 2021/6/22
 */

/**
 * Created by nan on 2021/6/21
 */
Ext.Loader.syncRequire([
    'CGP.mmaterialprocess.lossrate.view.workingunit.WorkDeviceCharacterGrid',
    'CGP.mmaterialprocess.lossrate.view.workingunit.WorkTypeCharacterTypeForm'
])
Ext.define('CGP.mmaterialprocess.lossrate.view.workingunit.WorkingUnitCharacterTab   ', {
    extend: 'Ext.tab.Panel',
    alias: 'widget.workingunitcharactertab',
    layout: 'card',
    /*    plain: true,
        tabPosition: 'left',*/
    getValue: function () {
        var me = this;
        var result = {
            workingUnitDescription: [
                {
                    clazz: 'com.qpp.qris.eds.domain.workingunit.WorkingUnitDescription',
                    characters: []
                }
            ]
        }
        for (var i = 0; i < me.items.items.length; i++) {
            var item = me.items.items[i];
            var data = item.getValue();
            if (!Ext.isEmpty(data)) {
                result.workingUnitDescription[0].characters = result.workingUnitDescription[0].characters.concat(data);
            }
        }
        return result;
    },
    setValue: function (data) {
        var me = this;
        me.rawData = {
            workingUnitDescription: data.workingUnitDescription
        };
        var workDeviceCharacterGridData = [];
        var workTypeCharacterTypeFormData = [];
        var workDeviceCharacterGrid = me.getComponent('workDeviceCharacterGrid');
        var workTypeCharacterTypeForm = me.getComponent('workTypeCharacterTypeForm');
        var characters = data.workingUnitDescription[0].characters;
        for (var i = 0; i < characters.length; i++) {
            var item = characters[i];
            if (item.clazz == 'com.qpp.qris.eds.domain.workingunit.ManPowerCharacter') {
                workTypeCharacterTypeFormData.push(item);

            } else if (item.clazz == 'com.qpp.qris.eds.domain.workingunit.DeviceDescription') {
                workDeviceCharacterGridData.push(item);
            }
        }
        workDeviceCharacterGrid.setValue(workDeviceCharacterGridData);
        workTypeCharacterTypeForm.setValue(workTypeCharacterTypeFormData);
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
                xtype: 'worktypecharactertypeform',
                itemId: 'workTypeCharacterTypeForm',
                title: i18n.getKey('productionMode')
            },
            {
                xtype: 'workdevicecharactergrid',
                itemId: 'workDeviceCharacterGrid',
                title: i18n.getKey('produce') + i18n.getKey('machine') + i18n.getKey('character')
            },
        ];
        me.callParent();
    }
})