/**
 * Created by nan on 2021/6/22
 */
Ext.define('CGP.mmaterialprocess.lossrate.view.workingunit.WorkTypeCharacterTypeForm', {
    extend: 'Ext.ux.form.ErrorStrickForm',
    alias: 'widget.worktypecharactertypeform',
    defaults: {
        allowBlank: true,
        padding: '10 25 0 25',
        width: 400
    },
    setValue: function (data) {
        var me = this;
        var result = {
            manual: false,
            mechanical: false,
        };
        var isMannual = me.getComponent('isMannual');
        if (data) {
            for (var i = 0; i < data.length; i++) {
                if (data[i].isMannual == true) {
                    result.manual = true;
                } else {
                    result.mechanical = true;
                }
            }
        }
        isMannual.setValue(result);
        
    },
    getValue: function () {
        var me = this;
        var manual = me.getComponent('isMannual');
        console.log(manual.getValue());
        var selected = manual.getValue();
        var result = [];
        if (selected['manual']) {
            result.push({
                clazz: 'com.qpp.qris.eds.domain.workingunit.ManPowerCharacter',
                isMannual: true
            })
        }
        if (selected['mechanical']) {
            result.push({
                clazz: 'com.qpp.qris.eds.domain.workingunit.ManPowerCharacter',
                isMannual: false
            })
        }
        return result;

    },
    initComponent: function () {
        var me = this;
        var controller = Ext.create('CGP.mmaterialprocess.lossrate.controller.Controller');
        me.items = [
            {
                xtype: 'checkboxgroup',
                name: 'manual',
                itemId: 'isMannual',
                minValue: 0,
                allowDecimals: true,
                fieldLabel: i18n.getKey('productionMode'),
                columns: 2,
                vertical: true,
                items: [
                    {boxLabel: '机器生产', name: 'manual', inputValue: true},
                    {boxLabel: '手工生产', name: 'mechanical', inputValue: true},
                ]
            }
        ];
        me.callParent();
    }
})