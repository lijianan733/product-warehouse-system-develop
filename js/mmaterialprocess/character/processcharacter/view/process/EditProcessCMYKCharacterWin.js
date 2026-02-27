/**
 * @Description:编辑输入物料特征配置的表单
 * @author nan
 * @date 2023/4/17
 */
Ext.Loader.syncRequire([
    'CGP.mmaterialprocess.character.techcharacter.view.TechRtObjectFeatureForm',
    'CGP.mmaterialprocess.character.techcharacter.model.CharacterFeatureModel'
])
Ext.define('CGP.mmaterialprocess.character.processcharacter.view.process.EditProcessCMYKCharacterWin', {
    extend: 'Ext.window.Window',
    alias: 'widget.edit_process_cmyk_character_win',
    record: null,
    outGrid: null,
    maxHeight: 800,
    maximizable: true,
    layout: 'fit',
    bbar: {
        xtype: 'bottomtoolbar',
        saveBtnCfg: {
            handler: function (btn) {
                var win = btn.ownerCt.ownerCt;
                if (win.isValid()) {
                    var data = win.getValue();
                    var controller = Ext.create('CGP.mmaterialprocess.character.processcharacter.controller.Controller');
                    controller.saveConfig(data, win.outGrid, win);
                    console.log(data);
                }
            }
        }
    },
    /**
     *  自己重新组织数据,把characters中的数据分成两种，物料特征，和物料spu属性特征
     */
    setValue: function (data) {
        var win = this;
        var form = win.getComponent('form');
        form.setValue(data);
    },
    getValue: function () {
        var win = this;
        var form = win.getComponent('form');
        var data = form.getValue();
        return data;
    },
    isValid: function () {
        var me = this;
        var form = me.getComponent('form');
        var isValid = form.isValid();
        return isValid;
    },
    initComponent: function () {
        var me = this;
        me.title = (me.record ? '编辑' : '新建') + '排版用色特征配置';
        me.items = [
            {
                xtype: 'errorstrickform',
                autoScroll: true,
                isValidForItems: true,
                itemId: 'form',
                defaults: {
                    margin: '5 25 5 25',
                    width: 450,
                    allowBlank: false
                },
                items: [
                    {
                        xtype: 'hiddenfield',
                        itemId: '_id',
                        name: '_id',
                        allowBlank: true
                    },
                    {
                        xtype: 'textfield',
                        itemId: 'description',
                        name: 'description',
                        fieldLabel: i18n.getKey('description')
                    },
                    {
                        xtype: 'hiddenfield',
                        itemId: 'clazz',
                        name: 'clazz',
                        value: 'com.qpp.qris.eds.domain.process.character.v2.ImpressionColorRangeDescription'
                    },
                    {
                        xtype: 'combo',
                        itemId: 'printIndex',
                        name: 'printIndex',
                        fieldLabel: i18n.getKey('打印次序'),
                        editable: false,
                        valueField: 'value',
                        displayField: 'display',
                        store: Ext.create('Ext.data.Store', {
                            fields: ['value', 'display'],
                            data: [
                                {
                                    value: 1,
                                    display: i18n.getKey('先打印正面')
                                }, {
                                    value: 2,
                                    display: i18n.getKey('先打印背面')
                                }
                            ]
                        })
                    },
                    {
                        xtype: 'uxfieldcontainer',
                        name: 'colors',
                        itemId: 'colors',
                        defaults: {
                            allowBlank: false,
                            flex: 1,
                        },
                        layout: 'hbox',
                        labelAlign: 'left',
                        tipInfo: '专色的总颜色数. 总损耗基数=lossBase*colors',
                        fieldLabel: i18n.getKey('印色范围'),
                        isValid: function () {
                            var me = this;
                            me.Errors = {};
                            var valid = true;
                            if (me.disabled == false && me.allowBlank == false) {
                                for (var i = 0; i < me.items.items.length; i++) {
                                    var item = me.items.items[i];
                                    if (item.disabled) {
                                    } else {
                                        if (item.isValid()) {
                                        } else {
                                            valid = false;
                                            me.Errors = item.getErrors();
                                        }
                                    }
                                }
                            }
                            return valid;
                        },
                        diyGetValue: function () {
                            var me = this;
                            var data = me.getValue();
                            if (data) {
                                return {
                                    start: data.start,
                                    end: data.end
                                }
                            }
                        },
                        items: [
                            {
                                xtype: 'numberfield',
                                name: 'start',
                                itemId: 'start',
                                minValue: 0,
                                vtype: 'minAndMax',
                                allowDecimals: false,
                            },
                            {
                                xtype: 'displayfield',
                                value: ' ~ ',
                                margin: '0 5 0 5',
                                width: 10,
                                flex: null,
                                diySetValue: function () {
                                }
                            },
                            {
                                xtype: 'numberfield',
                                name: 'end',
                                itemId: 'end',
                                minValue: 0,
                                vtype: 'minAndMax',
                                allowDecimals: false,
                            },
                        ]
                    },
                    {
                        xtype: 'uxfieldcontainer',
                        name: 'mixedPageQty',
                        itemId: 'mixedPageQty',
                        defaults: {
                            allowBlank: false,
                            width: 162.5
                        },
                        layout: 'hbox',
                        labelAlign: 'left',
                        fieldLabel: i18n.getKey('开版数量范围'),
                        isValid: function () {
                            var me = this;
                            me.Errors = {};
                            var valid = true;
                            if (me.disabled == false && me.allowBlank == false) {
                                for (var i = 0; i < me.items.items.length; i++) {
                                    var item = me.items.items[i];
                                    if (item.disabled) {
                                    } else {
                                        if (item.isValid()) {
                                        } else {
                                            valid = false;
                                            me.Errors = item.getErrors();
                                        }
                                    }
                                }
                            }
                            return valid;
                        },
                        diyGetValue: function () {
                            var me = this;
                            var data = me.getValue();
                            if (data) {
                                return {
                                    start: data.start,
                                    end: data.end
                                }
                            }
                        },
                        items: [
                            {
                                xtype: 'numberfield',
                                name: 'start',
                                itemId: 'start',
                                minValue: 0,
                                vtype: 'minAndMax',
                                allowDecimals: false,
                            },
                            {
                                xtype: 'displayfield',
                                value: ' ~ ',
                                margin: '0 5 0 5',
                                width: 10,
                                diySetValue: function () {
                                }
                            },
                            {
                                xtype: 'numberfield',
                                name: 'end',
                                itemId: 'end',
                                minValue: 0,
                                vtype: 'minAndMax',
                                allowDecimals: false,
                            },
                        ]
                    },
                    {
                        xtype: 'uxfieldcontainer',
                        name: 'mixedPageQty',
                        itemId: 'mixedPageQty',
                        defaults: {
                            allowBlank: false,
                            width: 162.5
                        },
                        layout: 'hbox',
                        labelAlign: 'left',
                        fieldLabel: i18n.getKey('开版数量范围'),
                        isValid: function () {
                            var me = this;
                            me.Errors = {};
                            var valid = true;
                            if (me.disabled == false && me.allowBlank == false) {
                                for (var i = 0; i < me.items.items.length; i++) {
                                    var item = me.items.items[i];
                                    if (item.disabled) {
                                    } else {
                                        if (item.isValid()) {
                                        } else {
                                            valid = false;
                                            me.Errors = item.getErrors();
                                        }
                                    }
                                }
                            }
                            return valid;
                        },
                        diyGetValue: function () {
                            var me = this;
                            var data = me.getValue();
                            if (data) {
                                return {
                                    start: data.start,
                                    end: data.end
                                }
                            }
                        },
                        items: [
                            {
                                xtype: 'numberfield',
                                name: 'start',
                                itemId: 'start',
                                minValue: 0,
                                vtype: 'minAndMax',
                                allowDecimals: false,
                            },
                            {
                                xtype: 'displayfield',
                                value: ' ~ ',
                                margin: '0 5 0 5',
                                width: 10,
                                diySetValue: function () {
                                }
                            },
                            {
                                xtype: 'numberfield',
                                name: 'end',
                                itemId: 'end',
                                minValue: 0,
                                vtype: 'minAndMax',
                                allowDecimals: false,
                            },
                        ]
                    },
                    {
                        xtype: 'uxfieldcontainer',
                        name: 'estimatedProduceQuantity',
                        itemId: 'estimatedProduceQuantity',
                        defaults: {
                            allowBlank: false,
                            width: 162.5
                        },
                        layout: {
                            type: 'hbox',
                            align: 'stretchmax'
                        },
                        labelAlign: 'left',
                        fieldLabel: i18n.getKey('预计生产数范围'),
                        isValid: function () {
                            var me = this;
                            me.Errors = {};
                            var valid = true;
                            if (me.disabled == false && me.allowBlank == false) {
                                for (var i = 0; i < me.items.items.length; i++) {
                                    var item = me.items.items[i];
                                    if (item.disabled) {
                                    } else {
                                        if (item.isValid()) {
                                        } else {
                                            valid = false;
                                            me.Errors = item.getErrors();
                                        }
                                    }
                                }
                            }
                            return valid;
                        },
                        diyGetValue: function () {
                            var me = this;
                            var data = me.getValue();
                            if (data) {
                                return {
                                    start: data.start,
                                    end: data.end
                                }
                            }
                        },
                        items: [
                            {
                                xtype: 'numberfield',
                                name: 'start',
                                vtype: 'minAndMax',
                                itemId: 'start',
                                minValue: 0,
                                allowDecimals: false,
                            },
                            {
                                xtype: 'displayfield',
                                value: ' ~ ',
                                margin: '0 5 0 5',
                                width: 10,
                                diySetValue: function () {
                                }
                            },
                            {
                                xtype: 'numberfield',
                                name: 'end',
                                minValue: 0,
                                vtype: 'minAndMax',
                                itemId: 'end',
                                allowDecimals: false,
                            },
                        ]
                    },
                ]
            }
        ];
        me.callParent();
        me.on('afterrender', function () {
            if (me.record) {
                me.setValue(me.record.getData());
                setTimeout(function () {
                    me.center();
                }, 250);
            }
        });
    },
}, function () {
    Ext.apply(Ext.form.field.VTypes, {
        minAndMax: function (val, field) {
            if (field.itemId == 'start') {
                var max = field.ownerCt.getComponent('end');
                if (Ext.isEmpty(max.getValue())) {
                    return true;
                }
                if (val < max.getValue()) {
                    max.clearInvalid()
                    return true;
                } else {
                    return false
                }
            } else {
                var min = field.ownerCt.getComponent('start');
                if (Ext.isEmpty(min.getValue())) {
                    return true;
                }
                if (val > min.getValue()) {
                    min.clearInvalid()
                    return true;
                } else {
                    return false
                }
            }
        },
        minAndMaxText: '请输入正确数值'
    })
})