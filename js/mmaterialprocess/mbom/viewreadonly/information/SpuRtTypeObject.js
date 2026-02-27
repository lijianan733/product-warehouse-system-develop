Ext.syncRequire(['CGP.mmaterialprocess.mbom.model.RtType']);
Ext.define("CGP.mmaterialprocess.mbom.viewreadonly.information.SpuRtTypeObject", {
    extend: "Ext.tree.Panel",
    width: 600,
    height: 500,
    collapsible: true,
    config: {
        rootVisible: false,
        useArrows: true,
        viewConfig: {
            stripeRows: true,
            selectedItemCls: '',
            focusedItemCls: '',
            overItemCls: ''
        }
    },
    autoScroll: true,
    children: null,
    selModel: {
        selType: 'rowmodel'
    },
    itemId: 'spuRtTypeObject',

    initComponent: function () {
        var me = this;
        me.title = i18n.getKey('spuAttribute');

        me.store = Ext.create('CGP.mmaterialprocess.mbom.store.RtAttributeTree', {
            root: {
                _id: "root"
            }
        });
        me.store.proxy.url = mBomApiPath + 'api/rtTypes/rtAttributeDefs';
        me.store.on('load', function (store, node, records) {
            Ext.Array.each(records, function (item) {
                //console.log(node);
                if (node.isRoot()) {
                    if (item.get('valueType') == 'CustomType') {
                        me.valueJsonObject[item.get('name')] = {};
                    } else {
                        if (!Ext.isEmpty(me.objectJson)) {
                            if (!Ext.isEmpty(me.objectJson[item.get('name')])) {
                                me.valueJsonObject[item.get('name')] = me.objectJson[item.get('name')]
                            } else {
                                me.valueJsonObject[item.get('name')] = null
                            }
                        }
                    }
                } else {
                    var path = node.getPath('name');
                    var array = path.split('/');
                    var valuePath = '$';
                    Ext.Array.each(array, function (item) {
                        if (!Ext.isEmpty(item)) {
                            valuePath += '.' + item;
                        }
                    });
                    if (item.get('valueType') == 'CustomType') {
                        jsonPath(me.valueJsonObject, valuePath)[0][item.get('name')] = {};
                    } else {
                        if (jsonPath(me.objectJson, valuePath)) {
                            jsonPath(me.valueJsonObject, valuePath)[0][item.get('name')] = jsonPath(me.objectJson, valuePath)[0][item.get('name')]
                        } else {
                            jsonPath(me.valueJsonObject, valuePath)[0][item.get('name')] = null
                        }
                    }
                }
            });
            Ext.each(records, function (item) {
                if ('root' != item.data._id) {
                    item.setId(item.data.parentId + '-' + item.data._id);
                    item.commit();
                }
            });
            Ext.Array.each(records, function (item) {
                if (me.data.clazz == 'com.qpp.qris.eds.domain.material.MMType') {
                    var path = item.getPath('name');
                    var array = path.split('/');
                    var valuePath = '$';
                    Ext.Array.each(array, function (item) {
                        if (!Ext.isEmpty(item)) {
                            valuePath += '.' + item;
                        }
                    });
                    if (me.objectJson) {
                        if (jsonPath(me.objectJson, valuePath)[0]) {
                            item.set('checked', true)
                        } else {
                            item.set('checked', false)
                        }
                    } else {
                        item.set('checked', false)
                    }
                    //item.set('checked',true)
                }
                //item.set('checked',true)
            });
            //me.getSelectionModel().selectAll();
        });
        me.columns = [
            {
                xtype: 'treecolumn',
                text: i18n.getKey('name'),
                //tdCls: 'vertical-middle',
                width: 200,
                dataIndex: 'name'
            },
            {
                text: i18n.getKey('value'),
                xtype: 'componentcolumn',
                width: 350,
                //dataIndex: 'value',
                listeners: {
                    beforerender: function (comp) {
                        //console.log(comp);
                        //return false;
                    }
                },
                renderer: function (value, metadata, record, a, b, c, view) {

//                    if(record.get('value')){
//                        return false;
//                    }
                    var valueType = record.get('valueType');
                    var selectType = record.get('selectType');
                    var options = record.get('options');
                    var array = record.getPath('name').split('/');
                    var valuePath = '$';
                    Ext.Array.each(array, function (item) {
                        if (!Ext.isEmpty(item)) {
                            valuePath += '.' + item;
                        }
                    });
                    var comp;
                    switch (selectType) {
                        case 'NON':
                            if (Ext.Array.contains(['String', 'Date'], valueType)) {
                                comp = {
                                    xtype: 'textfield',
                                    id: record.getId(),
                                    msgTarget: 'side',
                                    disabled: record.get('checked') == null ? false : !record.get('checked'),
                                    allowBlank: false,
                                    listeners: {
                                        change: function (comp, newValue, oldValue) {
                                            var array = record.getPath('name').split('/');
                                            var value = me.valueJsonObject;
                                            for (var i = 0; i < array.length; i++) {
                                                if (!Ext.isEmpty(array[i])) {

                                                    if (i == array.length - 1) {
                                                        if (Ext.isEmpty(newValue)) {
                                                            value[array[i]] = null;
                                                        } else {
                                                            value[array[i]] = newValue;
                                                        }
                                                        //me.objectJson = me.valueJsonObject;
                                                    } else {
                                                        value = value[array[i]];
                                                        me.objectJson = me.valueJsonObject;
                                                    }
                                                }
                                            }
                                        },
                                        afterrender: function (comp) {
                                            if (me.objectJson) {
                                                comp.setValue(jsonPath(me.objectJson, valuePath)[0]);
                                            }
                                        }
                                    }
                                }

                            } else if (Ext.Array.contains(['Number', 'int'], valueType)) {
                                comp = {
                                    xtype: 'numberfield',
                                    msgTarget: 'side',
                                    disabled: record.get('checked') == null ? false : !record.get('checked'),
                                    allowBlank: false,
                                    id: record.getId(),
                                    listeners: {
                                        change: function (comp, newValue, oldValue) {
                                            var array = record.getPath('name').split('/');
                                            var value = me.valueJsonObject;
                                            for (var i = 0; i < array.length; i++) {
                                                if (!Ext.isEmpty(array[i])) {

                                                    if (i == array.length - 1) {
                                                        if (Ext.isEmpty(newValue)) {
                                                            value[array[i]] = null;
                                                        } else {
                                                            value[array[i]] = newValue;
                                                        }
                                                        //me.objectJson = me.valueJsonObject;
                                                    } else {
                                                        value = value[array[i]];
                                                        me.objectJson = me.valueJsonObject;
                                                    }
                                                }
                                            }
                                        },
                                        afterrender: function (comp) {
                                            if (me.objectJson) {
                                                comp.setValue(jsonPath(me.objectJson, valuePath)[0]);
                                            }
                                        }
                                    }
                                }

                            } else if (valueType === 'Boolean') {
                                comp = {
                                    xtype: 'combo',
                                    displayField: 'name',
                                    valueField: 'value',
                                    disabled: record.get('checked') == null ? false : !record.get('checked'),
                                    msgTarget: 'side',
                                    id: record.getId(),
                                    allowBlank: false,
                                    editable: false,
                                    listeners: {
                                        change: function (comp, newValue, oldValue) {
                                            var array = record.getPath('name').split('/');
                                            var value = me.valueJsonObject;
                                            for (var i = 0; i < array.length; i++) {
                                                if (!Ext.isEmpty(array[i])) {

                                                    if (i == array.length - 1) {
                                                        if (Ext.isEmpty(newValue)) {
                                                            value[array[i]] = null;
                                                        } else {
                                                            value[array[i]] = newValue;
                                                        }
                                                        //me.objectJson = me.valueJsonObject;
                                                    } else {
                                                        value = value[array[i]];
                                                        me.objectJson = me.valueJsonObject;
                                                    }
                                                }
                                            }
                                        },
                                        afterrender: function (comp) {
                                            if (me.objectJson) {
                                                comp.setValue(jsonPath(me.objectJson, valuePath)[0]);
                                            }
                                        }
                                    },
                                    store: Ext.create('Ext.data.Store', {
                                        fields: ['name', 'value'],
                                        data: [
                                            {name: 'true', value: true},
                                            {name: 'false', value: false}
                                        ]
                                    }),
                                    queryMode: 'local'
                                }
                            }
                            break;
                        case 'SINGLE':
                            if (Ext.Array.contains(['String', 'Date', 'Number', 'int', 'Boolean'], valueType)) {
                                comp = {
                                    xtype: 'combo',
                                    displayField: 'name',
                                    msgTarget: 'side',
                                    editable: false,
                                    disabled: record.get('checked') == null ? false : !record.get('checked'),
                                    allowBlank: false,
                                    id: record.getId(),
                                    valueField: 'value',
                                    listeners: {
                                        change: function (comp, newValue, oldValue) {
                                            var array = record.getPath('name').split('/');
                                            var value = me.valueJsonObject;
                                            for (var i = 0; i < array.length; i++) {
                                                if (!Ext.isEmpty(array[i])) {

                                                    if (i == array.length - 1) {
                                                        if (Ext.isEmpty(newValue)) {
                                                            value[array[i]] = null;
                                                        } else {
                                                            value[array[i]] = newValue;
                                                        }
                                                        //me.objectJson = me.valueJsonObject;
                                                    } else {
                                                        value = value[array[i]];
                                                        me.objectJson = me.valueJsonObject;
                                                    }
                                                }
                                            }
                                        },
                                        afterrender: function (comp) {
                                            if (me.objectJson) {
                                                comp.setValue(jsonPath(me.objectJson, valuePath)[0]);
                                            }
                                        }
                                    },
                                    store: Ext.create('Ext.data.Store', {
                                        fields: ['name', 'value'],
                                        data: options
                                    }),
                                    queryMode: 'local'
                                }

                            }
                            break;
                        case 'MULTI':
                            if (Ext.Array.contains(['String', 'Date', 'Number', 'int', 'Boolean'], valueType)) {
                                comp = {
                                    xtype: 'combo',
                                    displayField: 'name',
                                    multiSelect: true,
                                    msgTarget: 'side',
                                    editable: false,
                                    disabled: record.get('checked') == null ? false : !record.get('checked'),
                                    id: record.getId(),
                                    allowBlank: false,
                                    valueField: 'value',
                                    listeners: {
                                        change: function (comp, newValue, oldValue) {
                                            var array = record.getPath('name').split('/');
                                            var value = me.valueJsonObject;
                                            for (var i = 0; i < array.length; i++) {
                                                if (!Ext.isEmpty(array[i])) {

                                                    if (i == array.length - 1) {
                                                        if (Ext.isEmpty(newValue)) {
                                                            value[array[i]] = null;
                                                        } else {
                                                            value[array[i]] = newValue;
                                                        }
                                                        //me.objectJson = me.valueJsonObject;
                                                    } else {
                                                        value = value[array[i]];
                                                        me.objectJson = me.valueJsonObject;
                                                    }
                                                }
                                            }
                                        },
                                        afterrender: function (comp) {
                                            if (me.objectJson) {
                                                comp.setValue(jsonPath(me.objectJson, valuePath)[0]);
                                            }
                                        }
                                    },
                                    store: Ext.create('Ext.data.Store', {
                                        fields: ['name', 'value'],
                                        data: options
                                    }),
                                    queryMode: 'local'
                                }

                            }
                            break;
                    }

                    return comp;
                }

            }
        ];

        me.listeners = {
            afterrender: function () {
                me.expandAll();
                me.store.on('load', function () {
                    //me.collapseAll();
                })
            },
            beforeload: function (sto, operation, e) {
                var type = operation.node.get('valueType');
                var rtTypeId;
                var customType = operation.node.get('customType');
                if (customType) {
                    rtTypeId = customType['_id'];
                }
                if (type == 'CustomType') {
                    sto.proxy.url = mBomApiPath + 'api/rtTypes/' + rtTypeId + '/rtAttributeDefs';
                } else {
                    //sto.proxy.url = mBomApiPath + 'api/admin/runtimeType/rtTypes/{id}/rtAttributeDefs';
                }
            },
            checkchange: function (node, newChecked) {
                if (Ext.getCmp(node.getId())) {
                    Ext.getCmp(node.getId()).setDisabled(!newChecked)
                }

                function eachNode(node) {
                    for (var j = 0; j < node.childNodes.length; j++) {
                        if (node.childNodes[j].hasChildNodes()) {
                            eachNode(node.childNodes[j]);
                        }
                        node.childNodes[j].set('checked', newChecked);
                        if (Ext.getCmp(node.childNodes[j].getId())) {
                            Ext.getCmp(node.childNodes[j].getId()).setDisabled(!newChecked)
                        }
                    }
                }

                eachNode(node);

                function eachParentNode(node) {
                    if (node.parentNode) {
                        //eachParentNode(node.parentNode);
                        var isTureArr = [];
                        node.parentNode.eachChild(function (childNode) {
                            if (childNode.get('checked')) {
                                isTureArr.push(childNode);
                            }
                        });
                        if (Ext.isEmpty(isTureArr)) {
                            node.parentNode.set('checked', false);
                            /*if(Ext.getCmp(node.getId())){
                                Ext.getCmp(node.getId()).setDisabled(true)
                            }*/
                            eachParentNode(node.parentNode);
                        } else {
                            node.parentNode.set('checked', true);
                            /*if(Ext.getCmp(node.getId())){
                                Ext.getCmp(node.getId()).setDisabled(false)
                            }*/
                            eachParentNode(node.parentNode);
                        }
                    }
                }

                eachParentNode(node);
            }
        };
        me.tbar = [];
        me.callParent(arguments);

    },
    getValue: function () {
        var me = this;

        var rtTypeId = me.down('toolbar').getComponent('customTypeComp').getValue();
        var spuRtType;
        var SpuRtTypeData = {};
        if (Ext.isEmpty(rtTypeId)) {
            return SpuRtTypeData;
        }
        var spuRtTypeRtObject = {};
        var jsonHaveNull = false;
        //var rtTypeId = me.getComponent('rtTypeId').getValue();
        if (me.data.clazz == 'com.qpp.qris.eds.domain.material.MMU') {
            spuRtType = null;
        } else {
            spuRtType = {idReference: rtTypeId, clazz: domainObj['RtType']}
        }
        var jsonValue = {};
        var rootNode = me.getRootNode();
        var arrNeedComp = [];
        var isBlankArr = [];

        function getJsonValue(rootNode) {

            Ext.Array.each(rootNode.childNodes, function (node) {

                //console.log(node);
                if (me.data.clazz == 'com.qpp.qris.eds.domain.material.MMType') {
                    if (rootNode.isRoot()) {
                        if (node.get('checked')) {
                            if (node.get('valueType') == 'CustomType') {
                                jsonValue[node.get('name')] = {};
                                if (node.hasChildNodes()) {
                                    getJsonValue(node);
                                }
                            } else {
                                jsonValue[node.get('name')] = Ext.getCmp(node.getId()).getValue();
                                arrNeedComp.push(Ext.getCmp(node.getId()));
                            }
                        }
                    } else {
                        var path = node.getPath('name');
                        var array = path.split('/');
                        var valuePath = '$';
                        for (var i = 0; i < array.length; i++) {
                            if (!Ext.isEmpty(array[i])) {
                                if (i != array.length - 1) {
                                    valuePath += '.' + array[i];
                                }
                            }
                        }

                        if (node.get('checked')) {
                            if (node.get('valueType') == 'CustomType') {
                                jsonPath(jsonValue, valuePath)[0][node.get('name')] = {};
                                if (node.hasChildNodes()) {
                                    getJsonValue(node);
                                }
                            } else {
                                jsonPath(jsonValue, valuePath)[0][node.get('name')] = Ext.getCmp(node.getId()).getValue();
                                arrNeedComp.push(Ext.getCmp(node.getId()));
                            }
                        }
                    }
                } else if (me.data.clazz == 'com.qpp.qris.eds.domain.material.MMU') {
                    if (rootNode.isRoot()) {
                        if (node.get('valueType') == 'CustomType') {
                            jsonValue[node.get('name')] = {};
                            if (node.hasChildNodes()) {
                                getJsonValue(node);
                            }
                        } else {
                            jsonValue[node.get('name')] = Ext.getCmp(node.getId()).getValue();
                            arrNeedComp.push(Ext.getCmp(node.getId()));
                        }

                    } else {
                        var path = node.getPath('name');
                        var array = path.split('/');
                        var valuePath = '$';
                        for (var i = 0; i < array.length; i++) {
                            if (!Ext.isEmpty(array[i])) {
                                if (i != array.length - 1) {
                                    valuePath += '.' + array[i];
                                }
                            }
                        }

                        if (node.get('valueType') == 'CustomType') {
                            jsonPath(jsonValue, valuePath)[0][node.get('name')] = {};
                            if (node.hasChildNodes()) {
                                getJsonValue(node);
                            }
                        } else {
                            jsonPath(jsonValue, valuePath)[0][node.get('name')] = Ext.getCmp(node.getId()).getValue();
                            arrNeedComp.push(Ext.getCmp(node.getId()));
                        }
                    }
                }
            });
        }

        getJsonValue(rootNode);
        if (!Ext.isEmpty(arrNeedComp)) {
            Ext.Array.each(arrNeedComp, function (item) {
                if (!item.isValid()) {
                    isBlankArr.push('blank');
                }
            })
        }
        if (me.data.rtObject) {
            var rtObjectData = {
                "clazz": "com.qpp.cgp.domain.bom.runtime.RtObject",
                "rtType": {
                    "idReference": rtTypeId,
                    "clazz": "com.qpp.cgp.domain.bom.attribute.RtType"
                }
            };
            rtObjectData.objectJSON = jsonValue;

            SpuRtTypeData.rtType = spuRtType;
            if (me.data.clazz == 'com.qpp.qris.eds.domain.material.MMU') {
                delete SpuRtTypeData.rtType;
            }
            SpuRtTypeData.rtObject = rtObjectData;
            if (Ext.isEmpty(isBlankArr)) {
                return SpuRtTypeData;
            } else {
                me.ownerCt.setActiveTab(me);
                Ext.Array.each(arrNeedComp, function (item) {
                    item.isValid();
                });
                return true;
            }

        } else {
            if (Ext.isEmpty(rtTypeId)) {
                SpuRtTypeData = {};
                if (Ext.isEmpty(isBlankArr)) {
                    return SpuRtTypeData;
                } else {
                    me.ownerCt.setActiveTab(me);
                    Ext.Array.each(arrNeedComp, function (item) {
                        item.isValid();
                    });
                    return true;
                }
            } else {
                SpuRtTypeData.rtType = spuRtType;
                SpuRtTypeData.rtObject = {
                    "clazz": "com.qpp.cgp.domain.bom.runtime.RtObject",
                    "rtType": {
                        "idReference": rtTypeId,
                        "clazz": "com.qpp.cgp.domain.bom.attribute.RtType"
                    },
                    "objectJSON": jsonValue
                };
                if (me.data.clazz == 'com.qpp.qris.eds.domain.material.MMU') {
                    delete SpuRtTypeData.rtType;
                }
                if (Ext.isEmpty(isBlankArr)) {
                    return SpuRtTypeData;
                } else {
                    me.ownerCt.setActiveTab(me);
                    Ext.Array.each(arrNeedComp, function (item) {
                        item.isValid();
                    });
                    return true;
                }
            }
        }

    },
    refreshData: function (data) {
        var me = this;
        me.data = data;
        //me.store.load();
        me.valueJsonObject = {};
        me.down('toolbar').removeAll();
        me.down('toolbar').setVisible(true);
        if (data.rtObject) {
            var objectJSON = data.rtObject.objectJSON;
            me.objectJson = objectJSON;
        }
        var rtTypeStore;
        var rtTypeTreeCombo = {
            name: 'customTypeComp',
            xtype: 'uxtreecombohaspaging',
            fieldLabel: i18n.getKey('spuRtType'),
            itemId: 'customTypeComp',
            displayField: 'name',
            infoUrl: mBomApiPath + 'api/rtTypes/{id}',
            valueField: '_id',
            haveReset: data.leaf,
            editable: false,
            rootVisible: false,
            selectChildren: false,
            canSelectFolders: true,
            width: 450,
            matchFieldWidth: true,
            multiselect: false,
            defaultColumnConfig: {
                renderer: function (value, metadata, record) {
                    return record.get("name") + '<font color="green"><' + record.get('_id') + '></font>';
                }
            },
            reset: function () {
                this.value = undefined;
                this.setRawValue('');
                this.ids = [];
                this.selectedRecords = [];
                this.recordPath = {};
                this.displayStr = [];
                var picker = this.picker;
                if (picker) {
                    var checkArr = picker.getChecked();
                    Ext.Array.each(checkArr, function (item) {
                        if (me.multiselect) {
                            item.set('checked', false);
                        }
                    });
                    var selectionModel = picker.getSelectionModel();
                    if (selectionModel) {
                        selectionModel.deselectAll();
                    }
                    if (picker.rendered == false) {
                        //未进行渲染
                    } else {
                        //已经渲染完成
                        picker.toFront();
                    }
                }
                var treeStore = this.getStore();
                treeStore.proxy.url = mBomApiPath + 'api/rtTypes/{root}/children';
                treeStore.clearFilter();
                treeStore.root = {
                    _id: me.rootNode,
                    name: ''
                };
                var node = new (treeStore.model)({'_id': me.rootNode});
                node.store = treeStore;
                var oldRootNode = treeStore.getRootNode();
                if (oldRootNode.getId() == node.getId()) {
                    //根节点未改变
                } else {
                    if (me.rootNode == 'root') {
                        treeStore.proxy.extraParams = null;
                        treeStore.setRootNode(node);
                        treeStore.load({
                            start: 0,
                            page: 1,
                            limit: 25,
                            node: node
                        });
                    } else {
                        treeStore.proxy.extraParams = {
                            'filter': '[{"name":"isQueryChildren","value":false,"type":"boolean"}]'
                        };
                        treeStore.setRootNode(node);
                        treeStore.load({
                            start: 0,
                            page: 1,
                            limit: 25,
                            node: node
                        });
                    }
                }
                this.fireEvent('change', this, this.getValue());
            },
            showSelectColumns: [
                {
                    dataIndex: '_id',
                    flex: 1,
                    text: i18n.getKey('id')
                },
                {
                    dataIndex: 'name',
                    text: i18n.getKey('name'),
                    flex: 2
                }
            ],
            listeners: {
                //展开时显示选中状态
                /*                expand: function (field) {
                                    var recursiveRecords = [];

                                    function recursivePush(node, setIds) {
                                        addRecRecord(node);
                                        node.eachChild(function (nodesingle) {
                                            if (nodesingle.hasChildNodes() == true) {
                                                recursivePush(nodesingle, setIds);
                                            } else {
                                                addRecRecord(nodesingle);
                                            }
                                        });
                                    };
                                    function addRecRecord(record) {
                                        for (var i = 0, j = recursiveRecords.length; i < j; i++) {
                                            var item = recursiveRecords[i];
                                            if (item) {
                                                if (item.getId() == record.getId()) return;
                                            }
                                        }
                                        if (record.getId() <= 0) return;
                                        recursiveRecords.push(record);
                                    };
                                    var node = field.tree.getRootNode();
                                    recursivePush(node, false);
                                    Ext.each(recursiveRecords, function (record) {
                                        var id = record.get(field.valueField);
                                        if (field.getValue() == id && !Ext.isEmpty(field.getValue())) {
                                            field.tree.getSelectionModel().select(record);
                                        }
                                    });
                                },*/
                afterrender: function (comp) {
                    comp.tree.expandAll();

                    if (data.clazz == 'com.qpp.qris.eds.domain.material.MMType') {
                        if (data.rtType) {
                            if (data.rtType.idReference) {
                                me.down('toolbar').setVisible(true);
                                comp.setInitialValue([data.rtType.idReference]);

                            }
                        } else {
                            comp.fireEvent('change', null, 'old');
                        }
                    } else {
                        me.down('toolbar').setVisible(false);
                        comp.fireEvent('change', null, 'old');
                        if (data.rtObject) {
                            var rtType = data.rtObject.rtType;
                            comp.setInitialValue([rtType['idReference']]);
                        }
                    }
                },
                change: function (comp, newValue, oldValue) {
                    if (Ext.isEmpty(newValue)) {
                        newValue = 'root';
                    }
                    me.getStore().proxy.url = mBomApiPath + 'api/rtTypes/' + newValue + '/rtAttributeDefs';
                    me.getStore().load({
                        callback: function (records) {
                            me.expandAll();
                        }
                    });

                }
            }
        };
        var checkRtType = {
            xtype: 'button',
            text: i18n.getKey('check') + i18n.getKey('rtType') + i18n.getKey('information'),
            handler: function (comp) {
                var rtTypeId = me.down('toolbar').getComponent('customTypeComp').getValue();
                JSOpen({
                    id: 'rttypespage',
                    url: path + "partials/mmaterialprocess/mbomrttype/rttype.html?rtType=" + rtTypeId,
                    title: 'RtType',
                    refresh: true
                });
                //comp.ownerCt.ownerCt.getValue()
            }
        };
        if (Ext.isEmpty(data.parent)) {
            rtTypeStore = Ext.create('CGP.mmaterialprocess.mbom.store.RtType');
            rtTypeTreeCombo.store = rtTypeStore;
            me.down('toolbar').add(rtTypeTreeCombo, checkRtType)
        } else {
            Ext.Ajax.request({
                url: mBomApiPath + 'api/eds/materialDTOs/' + data.parent['idReference'],
                method: 'GET',
                headers: {Authorization: 'Bearer ' + Ext.util.Cookies.get('token')},
                success: function (res) {
                    var responseMessage = Ext.JSON.decode(res.responseText);
                    var data = responseMessage.data;
                    var newData = {};
                    newData = data.material;
                    newData.categories = data.categories;
                    data = newData;
                    if (responseMessage.success) {
                        if (me.data.rtType) {
                            if (Ext.isEmpty(data.rtType)) {
                                rtTypeStore = Ext.create('CGP.mmaterialprocess.mbom.store.RtType');
                                rtTypeTreeCombo.store = rtTypeStore;
                                me.down('toolbar').add(rtTypeTreeCombo, checkRtType)
                            } else {
                                var rtTypeId = data.rtType.idReference;
                                Ext.Ajax.request({
                                    url: mBomApiPath + 'api/rtTypes/' + me.data.rtType['idReference'],
                                    method: 'GET',
                                    headers: {Authorization: 'Bearer ' + Ext.util.Cookies.get('token')},
                                    success: function (res) {
                                        var responseMessage = Ext.JSON.decode(res.responseText);
                                        var rtTypeData = responseMessage.data;
                                        if (responseMessage.success) {

                                            rtTypeStore = Ext.create('CGP.mmaterialprocess.mbom.store.RtType', {
                                                root: {
                                                    _id: rtTypeId,
                                                    name: rtTypeData.name
                                                }
                                            });
                                            rtTypeTreeCombo.store = rtTypeStore;
                                            rtTypeTreeCombo.rootVisible = true;
                                            me.down('toolbar').add(rtTypeTreeCombo, checkRtType)

                                        } else {
                                            Ext.Msg.alert('提示', '请求错误：' + responseMessage.data.message)
                                        }
                                    },
                                    failure: function (resp) {
                                        var response = Ext.JSON.decode(resp.responseText);
                                        Ext.Msg.alert(i18n.getKey('requestFailed'), response.data.message);
                                    }
                                });
                            }
                        } else {
                            rtTypeStore = Ext.create('CGP.mmaterialprocess.mbom.store.RtType');
                            rtTypeTreeCombo.store = rtTypeStore;
                            me.down('toolbar').add(rtTypeTreeCombo, checkRtType)
                        }

                    } else {
                        Ext.Msg.alert('提示', '请求错误：' + responseMessage.data.message)
                    }
                },
                failure: function (resp) {
                    var response = Ext.JSON.decode(resp.responseText);
                    Ext.Msg.alert(i18n.getKey('requestFailed'), response.data.message);
                }
            })
        }
    }
});
