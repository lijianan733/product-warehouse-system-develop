/**
 * Created by nan on 2021/7/21
 */
Ext.Loader.syncRequire([
    'CGP.mmaterialprocess.processcharacterdescription.model.ProcessCharacterDescriptionModel',
    'CGP.mmaterialprocess.processcharacterdescription.view.OutFieldSet',
    'CGP.common.commoncomp.MBomMaterialSelectField',
    'CGP.mmaterialprocess.processcharacterdescription.view.multi.TreeTechCharacterPanel'
])
Ext.define('CGP.mmaterialprocess.processcharacterdescription.view.multi.ArrayTechCharacterForm', {
    extend: 'Ext.ux.form.ErrorStrickForm',
    alias: 'widget.arraytechcharacterform',
    isValidForItems: true,//是否校验时用item.forEach来处理
    autoScroll: true,
    frame: false,
    border: false,
    layout: 'anchor',
    readOnly: false,
    defaults: {
        padding: 10,
        allowBlank: false,
        width: 450,
    },
    rawData: null,
    tbar: [
        {
            xtype: 'button',
            text: i18n.getKey('添加集合节点'),
            iconCls: 'icon_add',
            itemId: 'addOrderNodeBtn',
            count: 0,
            handler: function (btn) {
                var form = btn.ownerCt.ownerCt;
                form.addFieldSets([null]);
            }
        },
    ],
    isValid: function () {
        var me = this;
        var isValid = true;
        if (me.rendered) {
            var errors = {};
            for (var i = 0; i < me.items.items.length; i++) {
                var item = me.items.items[i];
                if (item.isValid() == false) {
                    isValid = false;
                    errors[item.title] = '该项不允许为空';
                }
            }
            isValid ? this.msgPanel.hide() : me.showErrors(errors);
        }
        return isValid;
    },
    getValue: function () {
        var me = this;
        var result = [];
        if (me.rendered == false) {
            result = me.rawData;
        } else {
            for (var i = 0; i < me.items.items.length; i++) {
                var item = me.items.items[i];
                result.push(item.getValue());
            }
        }
        return result;
    },
    setValue: function (data) {
        var me = this;
        var rawData = me.rawData = [];
        me.removeAll();
        for (var i = 0; i < data.characters.length; i++) {
            if (data.characters[i].clazz == 'com.qpp.qris.eds.domain.dbom.characters.CollectiveProcessContentCharacter') {
                rawData.push(data.characters[i]);
            }
        }
        me.addFieldSets(rawData);
    },
    initComponent: function () {
        var me = this;
        me.items = [];
        me.callParent();
    },
    /**
     * 批量添加组件
     * @param arrayData
     */
    addFieldSets: function (arrayData) {
        var me = this;
        var components = [];
        for (var i = 0; i < arrayData.length; i++) {
            var config = {
                xtype: "uxfieldset",
                width: '100%',
                collapsible: true,
                collapsed: false,
                margin: 25,
                title: i18n.getKey('config') + '_' + (me.items.items.length + i + 1),
                legendItemConfig: {
                    deleteBtn: {
                        hidden: false,
                        disabled: false
                    }
                },
                items: [
                    {
                        xtype: 'textfield',
                        value: 'com.qpp.qris.eds.domain.dbom.characters.CollectiveProcessContentCharacter',
                        name: 'clazz',
                        hidden: true,
                        itemId: 'clazz',
                    },
                    {
                        xtype: 'combo',
                        name: 'matcherType',
                        inputValue: true,
                        itemId: 'matcherType',
                        fieldLabel: i18n.getKey('compareType'),
                        valueField: 'value',
                        displayField: 'display',
                        editable: false,
                        isLike: false,
                        value: arrayData[i] ? arrayData[i].matcherType : null,
                        tipInfo: 'DMU关联的MMT上使用的工艺和单工序特征列表筛选的集合进行对比',
                        store: {
                            xtype: 'store',
                            fields: ['value', 'display'],
                            data: [
                                {
                                    value: 'EQUALS',
                                    display: i18n.getKey('等于')
                                },
                                {
                                    value: 'CONTAINS',
                                    display: i18n.getKey('超集')
                                },
                                {
                                    value: 'SUBSET',
                                    display: i18n.getKey('子集')
                                },
                            ]
                        },
                    },
                    {
                        xtype: 'gridfieldhascomplementarydata',
                        name: 'singleProcessDescriptions',
                        itemId: 'singleProcessDescriptions',
                        fieldLabel: i18n.getKey('单工序特征列表'),
                        width: 800,
                        autoScroll: true,
                        maxHeight: 350,
                        dataWindowCfg: {
                            width: 950
                        },
                        searchGridCfg: {
                            gridCfg: {
                                editAction: false,
                                deleteAction: false,
                                storeCfg: {//配置store的所有参数，只是把创建store推后到新建弹窗时
                                    clazz: 'CGP.mmaterialprocess.processcharacterdescription.store.ProcessCharacterDescriptionStore'
                                },
                            },
                            filterCfg: {
                                height: 80,
                                header: false,
                                layout: {
                                    type: 'table',
                                    columns: 2
                                },
                                items: [{
                                    name: '_id',
                                    xtype: 'textfield',
                                    hideTrigger: true,
                                    isLike: false,
                                    allowDecimals: false,
                                    fieldLabel: i18n.getKey('id'),
                                    itemId: '_id'
                                }, {
                                    name: 'description',
                                    xtype: 'textfield',
                                    isLike: false,
                                    fieldLabel: i18n.getKey('description'),
                                    itemId: 'description'
                                }, {
                                    name: 'clazz',
                                    xtype: 'textfield',
                                    isLike: false,
                                    hidden: true,
                                    value: 'com.qpp.qris.eds.domain.dbom.process.SingleProcessDescription',
                                    fieldLabel: i18n.getKey('type'),
                                    itemId: 'clazz',
                                }]
                            }
                        },
                        gridConfig: {
                            width: 545,
                            autoScroll: true,
                            viewConfig: {
                                enableTextSelection: true
                            },
                            store: {
                                xtype: 'store',
                                fields: [
                                    '_id', 'idReference', 'clazz', 'description'
                                ],
                                proxy: {
                                    type: 'pagingmemory'
                                },
                                data: arrayData[i] ? arrayData[i].singleProcessDescriptions : [],

                            },
                            bbar: {//底端的分页栏
                                xtype: 'pagingtoolbar',
                            },
                            columns: [
                                {
                                    dataIndex: '_id',
                                    width: 150,
                                    text: i18n.getKey('id')
                                },
                                {
                                    dataIndex: 'description',
                                    text: i18n.getKey('description'),
                                    width: 250,
                                    flex: 1,
                                }
                            ]
                        },
                    },
                ]
            };
            components.push(config);
        }
        me.suspendLayouts();
        me.add(components);
        me.resumeLayouts();
        me.doLayout();
    }
})