/**
 * Created by nan on 2020/3/5.
 */
Ext.Loader.syncRequire(['CGP.mmaterialprocess.mbom.view.preprocess.roundingpoint.model.RoundingPointModel']);
Ext.onReady(function () {
    var mmId = JSGetQueryString('mmId');
    var clazz = JSGetQueryString('clazz');
    var recordId = JSGetQueryString('recordId');
    var isReadOnly = JSGetQueryString('isReadOnly') == 'true';
    var nodeType = {
        'com.qpp.qris.eds.domain.material.MMType': 'MaterialType',
        'com.qpp.qris.eds.domain.material.MMU': 'MaterialSpu',
        'com.qpp.qris.eds.domain.bomitem.UnassignedMBomItem': 'bomItem',//待定
        'com.qpp.qris.eds.domain.bomitem.OptionalMBomItem': 'bomItem',//可选
        'com.qpp.qris.eds.domain.bomitem.CompleteMBomItem': 'bomItem',//完备
        'com.qpp.qris.eds.domain.bomitem.MultiBOMItem': 'bomItem',//多个
        'com.qpp.qris.eds.domain.bomitem.SingleBOMItem': 'bomItem',//单个
        'com.qpp.qris.eds.domain.decisionNode.MBICondition': 'mbiCondition',
        'com.qpp.qris.eds.domain.decisionNode.MBINode': 'mbiNode',
        'com.qpp.qris.eds.domain.decisionNode.MMNode': 'mmNode',
        'com.qpp.qris.eds.domain.decisionNode.MMCondition': 'mmCondition'
    };
    var icon = {
        bomItem: path + 'partials/mmaterialprocess/mbom/icon/B.png',
        MaterialType: path + 'partials/mmaterialprocess/mbom/icon/M1.png',
        MaterialSpu: path + 'partials/mmaterialprocess/mbom/icon/M1.png',
        mbiCondition: path + 'partials/mmaterialprocess/mbom/icon/D.png',
        mbiNode: path + 'partials/mmaterialprocess/mbom/icon/D.png',
        mmCondition: path + 'partials/mmaterialprocess/mbom/icon/D.png',
        mmNode: path + 'partials/mmaterialprocess/mbom/icon/D.png'
    };
    var completeTreeStore = Ext.create('CGP.mmaterialprocess.mbommapping.store.CompleteBom', {
        proxy: {
            type: 'treerest',
            url: mBomApiPath + 'api/eds/materials/' + mmId + '/competedTree/children',
            headers: {
                Authorization: 'Bearer ' + Ext.util.Cookies.get('token')
            },
            reader: {
                type: 'json',
                root: 'data'
            }
        },
        root: {
            _id: mmId,
            name: '',
        }
    });
    var controller = Ext.create('CGP.mmaterialprocess.mbom.view.preprocess.roundingpoint.controller.Controller');
    var optionalMMArr = null;
    completeTreeStore.on('load', function (store, node, records) {
        Ext.Array.each(records, function (item) {
            var clazz = item.get('clazz');
            if (clazz == 'com.qpp.qris.eds.domain.bomitem.UnassignedMBomItem'
                || clazz == 'com.qpp.qris.eds.domain.bomitem.OptionalMBomItem'
                || clazz == 'com.qpp.qris.eds.domain.bomitem.CompleteMBomItem') {
                node.removeChild(item);
            }
        });
        Ext.Array.each(records, function (item) {
            item.set('icon', icon[nodeType[item.get('clazz')]]);
        });
        Ext.each(records, function (item) {
            if ('root' != item.data._id) {
                item.setId(item.data.parentId + '-' + item.data._id);
                item.set('id', item.data._id);
                item.commit();
            }
            if (/BOMItem/i.test(item.get('clazz'))) {//处理展开只到BOMItem节点,i表示忽略大小写
                item.set('leaf', true);
            }
        });
    });
    var localMMStore = Ext.create('Ext.data.Store', {
        fields: [
            'name',
            '_id',
            'clazz'
        ],
        data: []
    });
    var page = Ext.widget({
            xtype: 'viewport',
            gridPage: 'main.html',
            layout: 'fit',
            createOrEdit: recordId ? 'edit' : 'create',
            items: [
                {
                    xtype: 'errorstrickform',
                    isValidForItems: true,
                    tbar: [
                        {
                            xtype: 'button',
                            text: i18n.getKey('save'),
                            iconCls: 'icon_save',
                            disabled: isReadOnly,
                            handler: function (btn) {
                                var form = btn.ownerCt.ownerCt;
                                if (form.isValid()) {
                                    var controller = Ext.create('CGP.mmaterialprocess.mbom.view.preprocess.roundingpoint.controller.Controller');
                                    controller.saveRoundingPointConfig(form.getValue(), form);
                                }
                            }
                        },
                    ],
                    recordId: recordId,
                    getValue: function () {
                        var form = this;
                        var result = {};
                        form.items.items.forEach(function (item) {
                            if (item.xtype == 'gridfieldwithcrud') {
                                result[item.getName()] = item.getSubmitValue();
                            } else {
                                result[item.getName()] = item.getValue();
                            }
                        });
                        result.mm = {
                            _id: mmId,
                            clazz: clazz
                        };
                        result.clazz = 'com.qpp.qris.prepss.domain.dto.RoundPointConfigDTO';
                        return result;
                    },
                    setValue: function (data) {
                        var me = this;
                        me.items.items.forEach(function (item) {
                            if (item.xtype == 'gridfieldwithcrud') {
                                item.setSubmitValue(data[item.getName()]);
                            } else {
                                item.setValue(data[item.getName()]);
                            }
                        })
                    },
                    layout: 'vbox',
                    defaults: {
                        allowBlank: false,
                        padding: '10 25 0 25',
                        width: 400,
                        readOnly: isReadOnly
                    },
                    items: [
                        {
                            name: 'description',
                            xtype: 'textfield',
                            fieldLabel: i18n.getKey('description'),
                            allowBlank: false,
                            itemId: 'description'
                        },
                        {
                            xtype: 'treecombo',
                            name: 'biId',
                            itemId: 'biId',
                            editable: false,
                            autoScroll: true,
                            fieldLabel: i18n.getKey('produce') + i18n.getKey('BOMItem'),
                            allowBlank: false,
                            valueField: 'id',
                            treeWidth: 450,
                            displayField: 'display',
                            multiselect: false,//卧槽，是小写的配置
                            store: completeTreeStore,
                            extraListeners: {
                                beforeselect: function () {
                                    
                                    if (/BOMItem/i.test(arguments[1].getData().clazz)) {//处理展开只到BOMItem节点,i表示ignore，忽略大小写
                                        return true;
                                    } else {
                                        Ext.Msg.alert(i18n.getKey('prompt'), '只能选择BOMItem类型节点');
                                        return false;
                                    }
                                },
                                itemexpand: function (node) {
                                    if (node.childNodes.length > 0) {//展开节点时，更改父节点图标样式
                                    }
                                    //更改当前节点下的所有子节点的图标
                                    for (var i = 0, len = node.childNodes.length; i < len; i++) {
                                        var curChild = node.childNodes[i];
                                        var type = curChild.get('clazz');
                                        curChild.set('icon', icon[nodeType[type]]);
                                    }
                                },
                                beforeload: function (sto, operation, e) {
                                    var currentNode = operation.node;
                                    var clazz;
                                    if (operation.node.raw) {
                                        clazz = operation.node.raw.clazz;
                                    }
                                    var parentNode = operation.node.parentNode;
                                    if (!operation.node.isRoot()) {
                                        var idRealArray = currentNode.get('_id').split('-');
                                        var path = idRealArray.slice(1).join('/');
                                        sto.proxy.url = mBomApiPath + 'api/eds/materials/' + mmId + '/competedTree/children?parentPath=' + path;
                                        delete sto.proxy.extraParams;
                                    }
                                }
                            },
                            listeners: {
                                change: function (view, newValue, oldValue) {
                                    
                                    var optionalScopes = view.ownerCt.getComponent('optionalScopes');
                                    if (newValue) {
                                        var mbiPath = null;
                                        if (view.tree.rendered) {//数已经渲染
                                            mbiPath = view.tree.getSelectionModel().getSelection()[0].data._id;
                                        } else {
                                            mbiPath = controller.getBomItemPath(newValue, mmId);

                                        }
                                        mbiPath = mbiPath.replace(mmId, '');
                                        mbiPath = mbiPath.replace(/-/g, '/');
                                        optionalMMArr = controller.buildMMArr(mmId, mbiPath);
                                        if (optionalMMArr.length > 0) {
                                            optionalScopes.setDisabled(false);
                                            console.log(optionalMMArr);
                                        } else {
                                            Ext.Msg.alert(i18n.getKey('prompt'), i18n.getKey(''))
                                        }
                                    } else {
                                        optionalScopes.setDisabled(true);
                                    }
                                }
                            },
                            defaultColumnConfig: {
                                xtype: 'treecolumn',
                                text: i18n.getKey('name'),
                                width: '100%',
                                dataIndex: 'displayName',
                                //locked: true,
                                renderer: function (value, metadata, record) {
                                    var id = record.get('_id').split('-').pop();
                                    if (Ext.isEmpty(record.get('type')) && !record.isRoot()) {
                                        var bomitemType = record.get('clazz').split('.').pop();
                                        return record.get("displayName") + '(' + '<front style="color: green">' + i18n.getKey(bomitemType) + '</front>' + ')' + '<' + id + '>';
                                    } else if (!Ext.isEmpty(record.get('type')) || record.isRoot()) {
                                        return record.get("displayName") + '<' + id + '>';
                                    }
                                }
                            }
                        },
                        {
                            name: 'biPath',
                            xtype: 'valueexfield',
                            fieldLabel: i18n.getKey('produce') + i18n.getKey('BOMItem') + i18n.getKey('path'),
                            allowBlank: false,
                            itemId: 'biPath',
                            commonPartFieldConfig: {
                                uxTextareaContextData: true
                            }
                        },
                        {
                            xtype: 'gridfieldwithcrud',
                            name: 'optionalScopes',
                            itemId: 'optionalScopes',
                            disabled: true,
                            fieldLabel: i18n.getKey('optionalScopes'),
                            width: 800,
                            height: 200,
                            minHeight: 100,
                            allowBlank: false,
                            gridConfig: {
                                renderTo: JSGetUUID(),
                                autoScroll: true,
                                minHeight: 100,
                                maxHeight: 200,
                                store: Ext.create('Ext.data.Store', {
                                    autoSync: true,
                                    fields: [
                                        {
                                            name: 'condition',
                                            type: 'object'
                                        },
                                        {
                                            name: 'point', type: 'object',
                                            convert: function (data) {
                                                if (data.idReference) {
                                                    data._id = data.idReference;
                                                }
                                                if (data._id) {
                                                    data.idReference = data._id;

                                                }
                                                return data;
                                            }
                                        },
                                        {
                                            name: 'optionalMMs', type: 'array',
                                            convert: function (data) {
                                                if (data) {
                                                    data = data.map(function (item) {
                                                        if (item.idReference) {
                                                            item._id = item.idReference;
                                                        }
                                                        if (item._id) {
                                                            item.idReference = item._id;

                                                        }
                                                        return item;
                                                    })
                                                    return data;
                                                }
                                            }
                                        }
                                    ],
                                    data: []
                                }),
                                columns: [
                                    {
                                        text: i18n.getKey('condition'),
                                        dataIndex: 'condition',
                                        tdCls: 'vertical-middle',
                                        width: 100,
                                        nullCanEdit: false,
                                        canChangeValue: false,
                                        xtype: 'valueexcomponentcolumn'
                                    },
                                    {
                                        text: i18n.getKey('roundingPointType'),
                                        dataIndex: 'point',
                                        tdCls: 'vertical-middle',
                                        width: 200,
                                        renderer: function (value, meteData, record) {
                                            return value.name + '(' + value._id + ')'
                                        }
                                    },
                                    {
                                        text: i18n.getKey('selectableMaterials'),
                                        dataIndex: 'optionalMMs',
                                        tdCls: 'vertical-middle',
                                        flex: 1,
                                        xtype: 'componentcolumn',
                                        renderer: function (value, mete, record, rowIndex, colIndex, store, gridView) {
                                            var result = '';
                                            if (value && value.length > 0) {
                                                for (var i = 0; i < value.length; i++) {
                                                    result += value[i].name + '(' + value[i]._id + ') ,'
                                                    if (i % 2 != 0) {
                                                        result += '<br>';
                                                    }

                                                }
                                                return '<div style="white-space:normal;word-wrap:break-word; overflow:hidden;">' + result + '</div>'
                                            } else {
                                                return '所有可选物料都计算都应取整'
                                            }
                                        }
                                    }
                                ]
                            },
                            saveHandler: function (btn) {
                                var form = btn.ownerCt.ownerCt;
                                var win = form.ownerCt;
                                if (form.isValid()) {
                                    var data = {};
                                    form.items.items.forEach(function (item) {
                                        if (item.disabled == false) {
                                            if (item.getName() == 'optionalMMs') {
                                                data[item.getName()] = item.getArrayValue();
                                            } else if (item.getName() == 'point') {
                                                data[item.getName()] = item.getArrayValue();
                                            } else {
                                                data[item.getName()] = item.getValue();
                                            }
                                        }
                                    });
                                    if (win.createOrEdit == 'create') {
                                        win.outGrid.store.add(data);
                                    } else {
                                        for (var i in data) {
                                            win.record.set(i, data[i]);
                                        }
                                    }
                                    win.close();
                                }
                            },
                            formItems: [
                                {
                                    name: 'condition',
                                    itemId: 'condition',
                                    allowBlank: false,
                                    xtype: 'valueexfield',
                                    fieldLabel: i18n.getKey('condition'),
                                    commonPartFieldConfig: {
                                        uxTextareaContextData: true,
                                        defaultValueConfig: {
                                            type: 'Boolean',
                                            typeSetReadOnly: true,
                                        }
                                    }
                                },
                                {
                                    name: 'point',
                                    itemId: 'point',
                                    xtype: 'gridcombo',
                                    fieldLabel: i18n.getKey('roundingPointType'),
                                    valueField: '_id',
                                    displayField: 'name',
                                    allowBlank: false,
                                    multiSelect: false,
                                    store: Ext.create('CGP.mmaterialprocess.roundingpointtype.store.RoundingPointTypeStore', {}),
                                    editable: false,
                                    matchFieldWidth: false,
                                    gridCfg: {
                                        height: 280,
                                        width: 550,
                                        columns: [
                                            {
                                                xtype: 'rownumberer',
                                                width: 40
                                            },
                                            {
                                                text: i18n.getKey('id'),
                                                width: 80,
                                                tdCls: 'vertical-middle',
                                                dataIndex: '_id'
                                            },
                                            {
                                                text: i18n.getKey('name'),
                                                width: 200,
                                                tdCls: 'vertical-middle',
                                                dataIndex: 'name'
                                            },
                                            {
                                                text: i18n.getKey('description'),
                                                dataIndex: 'description',
                                                xtype: 'gridcolumn',
                                                flex: 1,
                                                tdCls: 'vertical-middle',
                                            }
                                        ]
                                    }
                                },
                                {
                                    name: 'optionalMMs',
                                    itemId: 'optionalMMs',
                                    xtype: 'gridcombo',
                                    fieldLabel: i18n.getKey('selectableMaterials'),
                                    displayField: 'name',
                                    valueField: '_id',
                                    store: localMMStore,
                                    multiSelect: true,
                                    editable: false,
                                    haveReset: true,
                                    matchFieldWidth: false,
                                    tipInfo: i18n.getKey('selectableMaterials') + '为空时，表示默认所有可选物料都计算都应取整',
                                    gridCfg: {
                                        store: localMMStore,
                                        height: 280,
                                        width: 550,
                                        selType: 'checkboxmodel',
                                        columns: [
                                            {
                                                xtype: 'rownumberer',
                                                width: 40
                                            },
                                            {
                                                text: i18n.getKey('id'),
                                                width: 80,
                                                tdCls: 'vertical-middle',
                                                dataIndex: '_id'
                                            },
                                            {
                                                text: i18n.getKey('name'),
                                                width: 200,
                                                tdCls: 'vertical-middle',
                                                dataIndex: 'name'
                                            },
                                            {
                                                text: i18n.getKey('type'),
                                                dataIndex: 'clazz',
                                                xtype: 'gridcolumn',
                                                flex: 1,
                                                tdCls: 'vertical-middle',
                                                sortable: true,
                                                renderer: function (value, metadata) {
                                                    var resultValue = value.split('.').pop();
                                                    return '<div style="color: green">' + i18n.getKey(resultValue) + '</div>';
                                                }
                                            }
                                        ]
                                    },
                                    listeners: {
                                        afterrender: function (combo) {
                                            combo.store.proxy.data = optionalMMArr;
                                            combo.store.load();
                                        }
                                    }
                                },
                            ],
                            listeners: {
                                afterrender: function (gridCombo, newValue, oldValue) {
                                    //当该组件有值时，biId，biPath不能修改
                                    var biId = gridCombo.ownerCt.getComponent('biId');
                                    var biPath = gridCombo.ownerCt.getComponent('biPath');
                                    gridCombo._grid.getStore().on('datachanged', function (store) {
                                        if (store.getCount() > 0) {
                                            /*
                                                                                        biPath.setDisabled(true);
                                            */
                                            biId.setDisabled(true)
                                        } else {
                                            /*
                                                                                        biPath.setDisabled(false);
                                            */
                                            biId.setDisabled(false)
                                        }
                                    })
                                }
                            }
                        }
                    ],
                    listeners: {
                        afterrender: function (form) {
                            if (recordId) {
                                CGP.mmaterialprocess.mbom.view.preprocess.roundingpoint.model.RoundingPointModel.load(recordId, {
                                    scope: this,
                                    failure: function (record, operation) {
                                        //do something if the load failed
                                    },
                                    success: function (record, operation) {
                                        form.setValue(record.getData());
                                    },
                                    callback: function (record, operation) {
                                        //do something whether the load succeeded or failed
                                    }
                                })
                            }
                        }
                    }
                }
            ],
        })
    ;
})
