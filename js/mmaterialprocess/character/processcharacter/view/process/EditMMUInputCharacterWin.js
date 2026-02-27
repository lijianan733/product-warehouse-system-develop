/**
 * @Description:编辑输入物料特征配置的表单
 * @author nan
 * @date 2023/4/17
 */
Ext.Loader.syncRequire([
    'CGP.mmaterialprocess.character.techcharacter.view.TechRtObjectFeatureForm',
    'CGP.mmaterialprocess.character.techcharacter.model.CharacterFeatureModel',
    'CGP.mmaterialprocess.lossrate.store.MaterialStore',
    'CGP.mmaterialprocess.character.config.Config',
    'CGP.mmaterialprocess.character.processcharacter.model.MaterialSpecialModel'
])
Ext.define('CGP.mmaterialprocess.character.processcharacter.view.process.EditMMUInputCharacterWin', {
    extend: 'Ext.window.Window',
    alias: 'widget.edit_MMUInput_character_win',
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
    initComponent: function () {
        var me = this;
        var materialIds = [];
        var MaterialStore = Ext.create('CGP.mmaterialprocess.lossrate.store.MaterialStore', {
            autoLoad: true,
            params: {
                filter: '[{"name":"includeIds","value":"[' + materialIds.toString() + ']","type":"string"}]'
            }
        });
        var rtObjectAttributeValueMatcherType = CGP.mmaterialprocess.character.config.Config.rtObjectAttributeValueMatcherType;
        me.title = (me.record ? '编辑' : '新建') + '输入物料特征 <font color="black">（筛选出的工序必须同时满足路径特征和属性特征)</font>';
        me.items = [
            {
                xtype: 'errorstrickform',
                autoScroll: true,
                defaults: {
                    margin: '5 25 10 25',
                },
                itemId: 'form',
                items: [
                    {
                        xtype: 'textfield',
                        name: '_id',
                        itemId: '_id',
                        hidden: true,
                        fieldLabel: i18n.getKey('_id')
                    },
                    {
                        xtype: 'textfield',
                        name: 'clazz',
                        itemId: 'clazz',
                        hidden: true,
                        value: 'com.qpp.qris.eds.domain.process.character.v2.ProcessInputDescriptionV2',
                        fieldLabel: i18n.getKey('clazz')
                    },
                    {
                        xtype: 'textarea',
                        name: 'description',
                        itemId: 'description',
                        width: 450,
                        height: 60,
                        allowBlank: false,
                        fieldLabel: i18n.getKey('description')
                    },
                    {
                        xtype: 'gridfieldextendcontainer',
                        name: 'MMUPathCharacter',
                        itemId: 'MMUPathCharacter',
                        fieldLabel: '<font color="green" style="font-weight: bold">' + i18n.getKey('输入物料路径特征') + '</font>',
                        labelAlign: 'top',
                        width: '100%',
                        allowBlank: true,
                        maxHeight: 350,
                        gridConfig: {
                            simpleSelect: true,
                            menuDisabled: false,
                            materialIds: materialIds,
                            store: MaterialStore,
                            width: '100%',
                            tbar: [
                                {
                                    xtype: 'button',
                                    iconCls: 'icon_create',
                                    text: i18n.getKey('add'),
                                    handler: function (btn) {
                                        var outGrid = btn.ownerCt.ownerCt;
                                        var win = Ext.create('Ext.window.Window', {
                                            modal: true,
                                            constrain: true,
                                            width: 500,
                                            title: i18n.getKey('select') + i18n.getKey('MMU物料'),
                                            items: [
                                                {
                                                    xtype: 'errorstrickform',
                                                    items: [
                                                        {
                                                            xtype: 'mbommaterialselectfield',
                                                            fieldLabel: i18n.getKey('MMU物料'),
                                                            name: 'mmu',
                                                            itemId: 'mmu',
                                                            multiselect: true,
                                                            valueField: '_id',
                                                            margin: '5 25 15 25',
                                                            vtype: 'isMMU',
                                                            showCheckBox: false,
                                                            disabledConfig: {
                                                                type: 'MaterialType'
                                                            },
                                                            store: Ext.create('CGP.mmaterialprocess.mbom.store.Material', {
                                                                model: 'CGP.mmaterialprocess.character.processcharacter.model.MaterialSpecialModel',
                                                            }),
                                                            isHiddenCheckSelected: true,
                                                            /**
                                                             * 重写 对MMT节点不处理
                                                             * @param view
                                                             * @param record
                                                             * @param item
                                                             * @param index
                                                             * @param e
                                                             * @param eOpts
                                                             * @param treeCombo
                                                             * @returns {boolean}
                                                             */
                                                            itemTreeClick: function (view, record, item, index, e, eOpts, treeCombo) {
                                                                var me = treeCombo,
                                                                    checked = !record.get('checked');
                                                                if (record.get('type') == 'MaterialType') {
                                                                    return false;
                                                                }
                                                                if (record.get(me.valueField) > 0 && me.multiselect)
                                                                    record.set('checked', checked);
                                                                var node = me.tree.getRootNode().findChild(me.valueField, record.get(me.valueField), true);
                                                                if (node == null) {
                                                                    if (me.tree.getRootNode().get(me.valueField) == record.get(me.valueField)) node = me.tree.getRootNode();
                                                                    else
                                                                        return false;
                                                                }
                                                                if (me.multiselect == false) {
                                                                    me.ids = [];
                                                                    me.recordPath = {};
                                                                    me.displayStr = [];
                                                                    if (me.selectedRecords.length > 0 && me.multiselect) {
                                                                        me.selectedRecords[0].set('checked', false);
                                                                    }
                                                                    me.selectedRecords = [];
                                                                }
                                                                //if it can't select folders and it is a folder check existing values and return false
                                                                if (me.canSelectFolders == false && record.get('leaf') == false) {
                                                                    me.setRecordsValue(view, record, item, index, e, eOpts, treeCombo);
                                                                    return false;
                                                                }
                                                                //if record is leaf
                                                                if (record.get('leaf') == true) {
                                                                    if (checked == true) {
                                                                        me.addIds(record);
                                                                    } else {
                                                                        me.removeIds(record);
                                                                    }
                                                                } else //it's a directory
                                                                {
                                                                    me.recursiveRecords = [];
                                                                    if (checked == true) {
                                                                        if (me.multiselect == false) {
                                                                            if (me.canSelectFolders == true)
                                                                                me.addIds(record);
                                                                        } else {
                                                                            if (me.canSelectFolders == true) {
                                                                                if (me.selectChildren == true) {
                                                                                    me.recursivePush(node, true);
                                                                                } else {
                                                                                    me.addIds(record);
                                                                                }
                                                                            }
                                                                        }
                                                                    } else {
                                                                        if (me.multiselect == false) {
                                                                            if (me.canSelectFolders == true)
                                                                                me.recursiveUnPush(node);
                                                                            else
                                                                                me.removeIds(record);
                                                                        } else
                                                                            me.recursiveUnPush(node);
                                                                    }
                                                                }
                                                                if (me.canSelectFolders == true && me.multiselect == true) me.checkParentNodes(node.parentNode);
                                                                me.setRecordsValue(view, record, item, index, e, eOpts, treeCombo);
                                                            },
                                                            treePanelConfig: {
                                                                listeners: {
                                                                    'beforeselect': function (selectModel, selectedRecord, disSelectedRecord) {
                                                                        if (selectedRecord.get('type') == 'MaterialType') {
                                                                            return false;
                                                                        } else {
                                                                            return true;
                                                                        }
                                                                    },

                                                                }
                                                            }
                                                        }
                                                    ]
                                                }
                                            ],
                                            bbar: [
                                                '->',
                                                {
                                                    text: i18n.getKey('ok'),
                                                    itemId: 'okBtn',
                                                    iconCls: 'icon_agree',
                                                    width: 80,
                                                    handler: function (btn) {
                                                        var win = btn.ownerCt.ownerCt;
                                                        var form = win.items.items[0];
                                                        if (form.isValid()) {
                                                            var mmuArr = form.getComponent('mmu').getSubmitValue();
                                                            for (var i = 0; i < mmuArr.length; i++) {
                                                                if (outGrid.materialIds.indexOf(mmuArr[i]) == -1) {
                                                                    outGrid.materialIds.push(mmuArr[i]);
                                                                }
                                                            }
                                                            outGrid.store.proxy.extraParams = {
                                                                filter: '[{"name":"includeIds","value":"[' + outGrid.materialIds.toString() + ']","type":"string"}]'
                                                            };
                                                            outGrid.store.load();
                                                            win.close();
                                                        }
                                                    }
                                                }, {
                                                    text: i18n.getKey('cancel'),
                                                    iconCls: 'icon_cancel',
                                                    width: 80,
                                                    handler: function (btn) {
                                                        me.close()
                                                    }
                                                }
                                            ]
                                        });
                                        win.show();
                                    }
                                }
                            ],
                            columns: [
                                {
                                    xtype: 'actioncolumn',
                                    itemId: 'actioncolumn',
                                    width: 30,
                                    tdCls: 'vertical-middle',
                                    sortable: false,
                                    resizable: false,
                                    menuDisabled: true,
                                    items: [
                                        {
                                            iconCls: 'icon_remove icon_margin',
                                            itemId: 'actiondelete',
                                            tooltip: i18n.getKey('remove'),
                                            handler: function (view, rowIndex, colIndex, a, b, record) {
                                                var grid = view.ownerCt;
                                                Ext.Msg.confirm('提示', '确定删除？', callback);

                                                function callback(selector) {
                                                    if (selector === 'yes') {
                                                        grid.materialIds.splice(grid.materialIds.indexOf(record.getId()), 1);
                                                        grid.store.proxy.extraParams = {
                                                            filter: '[{"name":"includeIds","value":"[' + grid.materialIds.toString() + ']","type":"string"}]'
                                                        };
                                                        grid.store.load();
                                                    }
                                                }
                                            }
                                        }
                                    ]
                                },
                                {
                                    text: i18n.getKey('material') + i18n.getKey('id'),
                                    dataIndex: '_id',
                                    tdCls: 'vertical-middle',
                                    xtype: 'componentcolumn',
                                    width: 80,
                                    itemId: 'id',
                                },
                                {
                                    text: i18n.getKey('name'),
                                    dataIndex: 'name',
                                    width: 180,
                                    xtype: 'gridcolumn',
                                    itemId: 'name',
                                    tdCls: 'vertical-middle',
                                    sortable: true,
                                    renderer: function (value, metadata) {
                                        metadata.tdAttr = 'data-qtip="' + value + '"';
                                        return value;
                                    }
                                },
                                {
                                    text: i18n.getKey('unit'),
                                    dataIndex: 'unit',
                                    width: 80,
                                    xtype: 'gridcolumn',
                                    tdCls: 'vertical-middle',
                                    itemId: 'unit',
                                    renderer: function (value, metadata) {
                                        metadata.tdAttr = 'data-qtip="' + value + '"';
                                        return value;
                                    }
                                },
                                {
                                    text: i18n.getKey('status'),
                                    dataIndex: 'state',
                                    width: 80,
                                    xtype: 'gridcolumn',
                                    tdCls: 'vertical-middle',
                                    itemId: 'state',
                                    renderer: function (value, metadata) {
                                        metadata.tdAttr = 'data-qtip="' + value + '"';
                                        var stateText = {"Effective": "正在使用", "Ineffective": "未使用"};
                                        return stateText[value];
                                    }
                                },
                                {
                                    text: i18n.getKey('type'),
                                    dataIndex: 'type',
                                    xtype: 'gridcolumn',
                                    width: 80,
                                    itemId: 'type',
                                    sortable: false,
                                    tdCls: 'vertical-middle',
                                    renderer: function (value, metadata) {
                                        var type;
                                        if (value == 'MaterialSpu') {
                                            type = '<div style="color: green">' + i18n.getKey('MMU') + '</div>'
                                        } else if (value == 'MaterialType') {
                                            type = '<div style="color: blue">' + i18n.getKey('MMT') + '</div>'
                                        }
                                        return type;
                                    }
                                },
                                {
                                    text: i18n.getKey('description'),
                                    dataIndex: 'description',
                                    flex: 1,
                                    xtype: 'gridcolumn',
                                    itemId: 'description',
                                    tdCls: 'vertical-middle',
                                    renderer: function (value, metadata) {
                                        metadata.tdAttr = 'data-qtip="' + value + '"';
                                        return i18n.getKey(value);
                                    }
                                }
                            ],
                            bbar: {
                                xtype: 'pagingtoolbar',
                                store: MaterialStore
                            }
                        },
                        diySetValue: function (data) {
                            var me = this;
                            var grid = me.getGrid();
                            var optionalMMUIds = [];
                            if (data && data[0]) {
                                optionalMMUIds = data[0].optionalMMUIds;
                            }
                            grid.materialIds = optionalMMUIds;
                            grid.store.proxy.extraParams = {
                                filter: '[{"name":"includeIds","value":"[' + grid.materialIds.toString() + ']","type":"string"}]'
                            };
                            grid.store.load();
                        },
                        diyGetValue: function () {
                            var me = this;
                            var ids = me.getGrid().materialIds;
                            if (ids.length > 0) {
                                return [{
                                    clazz: 'com.qpp.qris.eds.domain.loss.MMUPathCharacter',
                                    optionalMMUIds: ids
                                }];
                            }
                        }
                    },
                    {
                        xtype: 'gridfieldextendcontainer',
                        name: 'MMURtObjectCharacter',
                        itemId: 'MMURtObjectCharacter',
                        fieldLabel: '<font color="green" style="font-weight: bold">' + i18n.getKey('输入物料的属性特征') + '</font>',
                        labelAlign: 'top',
                        width: '100%',
                        allowBlank: true,
                        maxHeight: 350,
                        gridConfig: {
                            width: '100%',
                            simpleSelect: true,
                            menuDisabled: false,
                            store: {
                                xtype: 'store',
                                fields: [
                                    {
                                        name: 'description',
                                        type: 'string'
                                    },
                                    {
                                        name: 'clazz',
                                        type: 'string'
                                    },
                                    {
                                        name: 'attrJsonpath',
                                        type: 'string'
                                    },
                                    {
                                        name: 'regex',
                                        type: 'string'
                                    },
                                    {
                                        name: 'comparedValue',
                                        type: 'string'
                                    },
                                    {
                                        name: 'matcherType',
                                        type: 'string'
                                    }],
                                data: [],
                                proxy: {
                                    type: 'memory',
                                }
                            },
                            tbar: [
                                {
                                    xtype: 'button',
                                    iconCls: 'icon_create',
                                    text: i18n.getKey('add'),
                                    handler: function (btn) {
                                        var outGrid = btn.ownerCt.ownerCt;
                                        var win = Ext.create('Ext.window.Window', {
                                            modal: true,
                                            constrain: true,
                                            title: i18n.getKey('create') + i18n.getKey('输入物料的属性特征'),
                                            layout: 'fit',
                                            items: [{
                                                xtype: 'techrtobjectfeatureform',
                                                itemId: 'form',
                                                diyGetValue: function () {
                                                    var me = this;
                                                    var data = me.getValue();
                                                    return data;
                                                }
                                            }],
                                            bbar: {
                                                xtype: 'bottomtoolbar',
                                                saveBtnCfg: {
                                                    handler: function (btn) {
                                                        var win = btn.ownerCt.ownerCt;
                                                        var form = win.getComponent('form');
                                                        if (form.isValid()) {
                                                            var data = form.diyGetValue();
                                                            console.log(data);
                                                            outGrid.store.proxy.data.push(data);
                                                            outGrid.store.load();
                                                            win.close();
                                                        }
                                                    }
                                                }
                                            }
                                        });
                                        win.show();
                                    }
                                }
                            ],
                            columns: [
                                {
                                    xtype: 'actioncolumn',
                                    itemId: 'actioncolumn',
                                    width: 60,
                                    tdCls: 'vertical-middle',
                                    sortable: false,
                                    resizable: false,
                                    menuDisabled: true,
                                    items: [
                                        {
                                            iconCls: 'icon_edit icon_margin',
                                            itemId: 'actionedit',
                                            tooltip: 'Edit',
                                            handler: function (view, rowIndex, colIndex, event, el, record) {
                                                var outGrid = view.ownerCt;
                                                var win = Ext.create('Ext.window.Window', {
                                                    modal: true,
                                                    constrain: true,
                                                    record: record,
                                                    rowIndex: rowIndex,
                                                    title: i18n.getKey('edit') + i18n.getKey('物料spu属性特征'),
                                                    layout: 'fit',
                                                    items: [{
                                                        xtype: 'techrtobjectfeatureform',
                                                        itemId: 'form',
                                                        diyGetValue: function () {
                                                            var me = this;
                                                            var data = me.getValue();
                                                            return data;
                                                        },
                                                        diySetValue: function (data) {
                                                            var me = this;
                                                            var formData = data;
                                                            if (formData.regex) {
                                                                formData.mappingType = 'regex';
                                                            } else {
                                                                formData.mappingType = 'accurate';
                                                            }
                                                            me.items.items.forEach(function (item) {
                                                                if (item.disabled == false) {
                                                                    if (item.diySetValue) {
                                                                        item.diySetValue(formData[item.getName()]);
                                                                    } else {
                                                                        item.setValue(formData[item.getName()]);
                                                                    }
                                                                }
                                                            })
                                                        },
                                                    }],
                                                    listeners: {
                                                        afterrender: function () {
                                                            var me = this;
                                                            var form = me.getComponent('form');
                                                            form.diySetValue(record.getData());
                                                        }
                                                    },
                                                    bbar: {
                                                        xtype: 'bottomtoolbar',
                                                        saveBtnCfg: {
                                                            handler: function (btn) {
                                                                var win = btn.ownerCt.ownerCt;
                                                                var form = win.getComponent('form');
                                                                if (form.isValid()) {
                                                                    var data = form.diyGetValue();
                                                                    console.log(data);
                                                                    outGrid.store.proxy.data[win.rowIndex] = data;
                                                                    outGrid.store.load();
                                                                    win.close();
                                                                }
                                                            }
                                                        }
                                                    }
                                                });
                                                win.show();
                                            }
                                        },
                                        {
                                            iconCls: 'icon_remove icon_margin',
                                            itemId: 'actiondelete',
                                            tooltip: i18n.getKey('remove'),
                                            handler: function (view, rowIndex, colIndex, a, b, record) {
                                                var grid = view.ownerCt;
                                                Ext.Msg.confirm('提示', '确定删除？', callback);

                                                function callback(selector) {
                                                    if (selector === 'yes') {
                                                        grid.store.proxy.data.splice(rowIndex, 1);
                                                        grid.store.load();
                                                    }
                                                }
                                            }
                                        }
                                    ]
                                },
                                {
                                    text: i18n.getKey('description'),
                                    width: 200,
                                    dataIndex: 'description',
                                    renderer: function (value, mateData, record) {
                                        return value;
                                    }
                                },
                                {
                                    text: i18n.getKey('type'),
                                    width: 200,
                                    dataIndex: 'codeOrId',
                                    renderer: function (value, mateData, record) {
                                        var rtObjectCharacters = record.getData();
                                        if (rtObjectCharacters.clazz == 'com.qpp.qris.eds.domain.dbom.characters.RtObjectAttributeNameCharacter') {
                                            return i18n.getKey('属性名匹配');
                                        } else if (rtObjectCharacters.clazz == 'com.qpp.qris.eds.domain.dbom.characters.RtObjectAttributeValueCharacter') {
                                            return i18n.getKey('属性值匹配');
                                        }
                                    }
                                },
                                {
                                    text: i18n.getKey('匹配规则'),
                                    dataIndex: 'codeScope',
                                    flex: 1,
                                    renderer: function (value, mateData, record) {
                                        var rtObjectCharacters = record.getData();
                                        if (rtObjectCharacters.clazz == 'com.qpp.qris.eds.domain.dbom.characters.RtObjectAttributeNameCharacter') {
                                            if (Ext.isEmpty(rtObjectCharacters['regex'])) {
                                                return '精确匹配属性名<br>' +
                                                    '属性名路径为：' + rtObjectCharacters['attrJsonpath'];
                                            } else {
                                                return '正则表达式匹配属性名<br>' +
                                                    '正则表达式为:' + rtObjectCharacters['regex'];
                                            }
                                        } else if (rtObjectCharacters.clazz == 'com.qpp.qris.eds.domain.dbom.characters.RtObjectAttributeValueCharacter') {
                                            var operator = rtObjectCharacters['matcherType'];
                                            var operatorName = '';
                                            rtObjectAttributeValueMatcherType.forEach(function (item) {
                                                if (item.value == operator) {
                                                    operatorName = item.display;
                                                }
                                            })
                                            return '属性路径为：' + rtObjectCharacters['attrJsonpath'] + '<br>属性值 ' + operatorName + ' ' + rtObjectCharacters['comparedValue'];
                                        }
                                    }
                                }
                            ],
                        },
                        diyGetValue: function () {
                            var me = this;
                            var result = [];
                            var store = me.getStore();
                            for (var i = 0; i < store.getCount(); i++) {
                                var record = store.getAt(i);
                                result.push(record.getData());
                            }
                            if (result.length > 0) {
                                return [{
                                    rtObjectCharacters: result,
                                    clazz: 'com.qpp.qris.eds.domain.loss.MMURtObjectCharacter'
                                }];
                            } else {
                                return null;
                            }
                        },
                        diySetValue: function (data) {
                            var me = this;
                            var store = me.getStore();
                            var rtObjectCharacters = [];
                            if (data && data[0]) {
                                rtObjectCharacters = data[0].rtObjectCharacters;
                            }
                            store.proxy.data = rtObjectCharacters || [];
                            store.load();
                        }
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
    /**
     *  自己重新组织数据,把characters中的数据分成两种，物料特征，和物料spu属性特征
     */
    setValue: function (data) {
        var win = this;
        var form = win.getComponent('form');
        var characters = data.characters;
        var MMUPathCharacter = [];
        var MMURtObjectCharacter = [];
        for (var i = 0; i < characters.length; i++) {
            var item = characters[i];
            if (item.clazz == 'com.qpp.qris.eds.domain.loss.MMUPathCharacter') {
                MMUPathCharacter.push(item);
            } else if (item.clazz == 'com.qpp.qris.eds.domain.loss.MMURtObjectCharacter') {
                MMURtObjectCharacter.push(item);
            }
        }
        data.MMURtObjectCharacter = MMURtObjectCharacter;
        data.MMUPathCharacter = MMUPathCharacter;
        form.setValue(data);

    },
    /**
     * 获取值
     */
    getValue: function () {
        var win = this;
        var form = win.getComponent('form');
        var data = form.getValue();
        data.characters = [];
        data.characters = data.characters.concat(data.MMUPathCharacter || []);
        data.characters = data.characters.concat(data.MMURtObjectCharacter || []);
        delete data.MMUPathCharacter;
        delete data.MMURtObjectCharacter;
        return data;
    },
    isValid: function () {
        var me = this;
        var form = me.getComponent('form');
        var data = me.getValue();
        var isValid = form.isValid();
        if (data.characters.length == 0) {
            isValid = false;
            Ext.Msg.alert(i18n.getKey('prompt'), JSTransformHtml('该配置必须至少有一条"输入物料路径特征"' +
                '或者"输入物料的属性特征"'));
        }
        return isValid;
    }
})