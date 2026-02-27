/**
 * Created by nan on 2025/07/04
 * design属性，与物料的设计相关的属性，只有在运行时有用。
 * 作为SMT的特有属性。
 * 在MMVT里面为各种配置，提供运行时数据，产品映射到这些属性上，再在mmvt上各种配置上使用
 * 只记录rtType,不记录rtObject
 */
Ext.Loader.syncRequire([
    'CGP.common.field.RtTypeSelectField'
])
Ext.define("CGP.material.view.information.DesignRtTypeObject", {
    extend: "Ext.tree.Panel",
    alias: 'widget.design_rttype_object',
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
        selType: 'rowmodel',
        checkOnly: true
    },
    itemId: 'designAttr',
    rootNode: 'root',//根节点的位置
    initComponent: function () {
        var me = this;
        me.title = i18n.getKey('design属性');
        me.store = Ext.create('CGP.material.store.RtAttributeTree', {
            root: {
                _id: "root"
            }
        });
        me.store.proxy.url = adminPath + 'api/rtTypes/rtAttributeDefs';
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
        });
        me.columns = [
            {
                xtype: 'treecolumn',
                dataIndex: '_id',
                width: 200,
                tdCls: 'vertical-middle',
                text: i18n.getKey('id'),
            },
            {
                text: i18n.getKey('name'),
                width: 200,
                dataIndex: 'name'
            },
            {
                dataIndex: 'valueType',
                text: i18n.getKey('valueType'),
                width: 150
            },
            {
                xtype: 'uxarraycolumn',
                dataIndex: 'options',
                text: i18n.getKey('选项'),
                width: 300,
                renderer: function (value, metaData, record) {
                    return `${value.name} (值:${value.value})`;
                }
            },
            {
                dataIndex: 'selectType',
                text: i18n.getKey('selectType'),
                width: 150,
                renderer: function (value) {
                    var map = {
                        NON: '输入型',
                        SINGLE: '单选型',
                        MULTI: '多选型'
                    }
                    return map[value];
                }
            },
            {
                dataIndex: 'valueDefault',
                text: i18n.getKey('valueDefault'),
                tdCls: 'vertical-middle',
                itemId: 'valueDefault',
                flex: 1,
                renderer: function (value, metaData, record) {
                    var options = record.get('options');
                    if (!Ext.isEmpty(value) && options.length > 0) {
                        var result = '';
                        options.map(function (item) {
                            if (item.value == value) {
                                result += '选项名：' + item.name + '<br>';
                                result += '选项值：' + item.value + '<br>';
                            }
                        })
                        return result;
                    } else {
                        return value;
                    }
                }
            }

        ];
        me.listeners = {
            beforeload: function (sto, operation, e) {
                var type = operation.node.get('valueType');
                var rtTypeId;
                var customType = operation.node.get('customType');
                if (customType) {
                    rtTypeId = customType['_id'];
                }
                if (type == 'CustomType') {
                    sto.proxy.url = adminPath + 'api/rtTypes/' + rtTypeId + '/rtAttributeDefs';
                } else {
                    //sto.proxy.url = adminPath + 'api/admin/runtimeType/rtTypes/{id}/rtAttributeDefs';
                }
            },
        };
        me.tbar = [];
        me.callParent(arguments);

    },
    getValue: function () {
        var me = this;
        var rtTypeData = {
            descriptionAttributeSchema: null,
        };
        //未渲染
        if (me.rendered == false) {
            return {
                descriptionAttributeSchema: me.data.descriptionAttributeSchema
            };
        } else {
            //渲染了，没RTtype
            var rtTypeId = me.down('toolbar').getComponent('customTypeComp').getValue();
            var rtType = {_id: rtTypeId, idReference: 'RtType', clazz: domainObj['RtType']};
            if (Ext.isEmpty(rtTypeId)) {
                return rtTypeData;
            } else {
                rtTypeData.descriptionAttributeSchema = rtType;
                return rtTypeData;
            }
        }
    },
    refreshData: function (data) {
        var me = this;
        if (data.clazz == 'com.qpp.cgp.domain.bom.MaterialType') {
            data.type = 'MaterialType'
        } else if (data.clazz == 'com.qpp.cgp.domain.bom.MaterialSpu') {
            data.type = 'MaterialSpu'
        }
        me.data = data;
        me.valueJsonObject = {};
        me.down('toolbar').removeAll();
        var rtTypeStore;
        var descriptionAttributeSchema = data.descriptionAttributeSchema;
        var rtTypeTreeCombo = {
            name: 'customTypeComp',
            xtype: 'rttypeselectfield',
            fieldLabel: i18n.getKey('rtType'),
            itemId: 'customTypeComp',
            haveReset: true,
            width: 450,
            parentMaterialRtType: null,//父节点的RtType，作为重置时的根节点，如果没有根节点为root
            listeners: {
                afterrender: function (comp) {
                    comp.tree.expandAll();
                    if (descriptionAttributeSchema) {
                        comp.setInitialValue([descriptionAttributeSchema._id]);
                    } else {
                        comp.fireEvent('change', null, 'old');
                    }
                },
                change: function (comp, newValue, oldValue) {
                    if (!Ext.isEmpty(newValue)) {
                        me.getStore().proxy.url = adminPath + 'api/rtTypes/' + newValue + '/rtAttributeDefs';
                    } else {
                        me.getStore().proxy.url = adminPath + 'api/rtTypes/root/rtAttributeDefs';
                    }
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
                    url: path + "partials/rttypes/rttype.html?rtType=" + rtTypeId,
                    title: 'RtType',
                    refresh: true
                });
            }
        };
        if (Ext.isEmpty(data.parentMaterialType)) {//无父物料
            var params = null;
            if (descriptionAttributeSchema) {//若选择了指定的物料类型了
                params = {
                    filter: '[{"name":"isQueryChildren","value":false,"type":"boolean"}]'
                }
            }
            rtTypeStore = Ext.create('CGP.material.store.RtType', {
                root: {
                    _id: descriptionAttributeSchema ? descriptionAttributeSchema['_id'] : 'root',//有选择了RtType，和未选择物料
                    name: descriptionAttributeSchema ? descriptionAttributeSchema['name'] : null
                },
                params: params
            });
            rtTypeTreeCombo.store = rtTypeStore;
            rtTypeTreeCombo.parentMaterialRtType = {
                _id: 'root',
                name: null
            };
            me.down('toolbar').add(rtTypeTreeCombo, checkRtType)
        } else {//有父物料

            var url1 = adminPath + 'api/materials/' + data.parentMaterialType["_id"];
            JSAjaxRequest(url1, "GET", true, null, null, function (require, success, response) {
                if (success) {
                    var responseText = Ext.JSON.decode(response.responseText);
                    if (responseText.success) {
                        var parentData = responseText.data;
                        if (parentData.descriptionAttributeSchema) {//父物料有rtType,获取到父物料的rtTpype名称
                            var rtTypeId = parentData.descriptionAttributeSchema._id;
                            var url2 = adminPath + 'api/rtTypes/' + rtTypeId;
                            JSAjaxRequest(url2, "GET", false, null, null, function (require, success, response) {
                                if (success) {
                                    var responseText = Ext.JSON.decode(response.responseText);
                                    if (responseText.success) {
                                        rtTypeTreeCombo.parentMaterialRtType = {
                                            _id: responseText.data._id,
                                            name: responseText.data.name
                                        };
                                    }
                                }
                            });
                            if (me.data.descriptionAttributeSchema) {//父物料有rtType,子物料也选择了子rtType
                                var url3 = adminPath + 'api/rtTypes/' + me.data.descriptionAttributeSchema['_id'];
                                JSAjaxRequest(url3, "GET", true, null, null, function (require, success, response) {
                                    if (success) {
                                        var responseText = Ext.JSON.decode(response.responseText);
                                        if (responseText.success) {
                                            var rtTypeData = responseText.data;
                                            rtTypeStore = Ext.create('CGP.material.store.RtType', {
                                                root: {
                                                    _id: me.data.descriptionAttributeSchema['_id'],
                                                    name: rtTypeData.name
                                                },
                                                params: {
                                                    filter: '[{"name":"isQueryChildren","value":false,"type":"boolean"}]'
                                                }
                                            });
                                            me.rootNode = rtTypeId;//父物料选择了指定的rtType
                                            rtTypeTreeCombo.store = rtTypeStore;
                                            rtTypeTreeCombo.rootVisible = true;
                                            me.down('toolbar').add(rtTypeTreeCombo, checkRtType)
                                        }
                                    }
                                });

                            } else {//父物料有rtType,子物料未选择rtType
                                rtTypeStore = Ext.create('CGP.material.store.RtType', {
                                    root: {
                                        _id: parentData.descriptionAttributeSchema._id
                                    },
                                    params: {
                                        filter: '[{"name":"isQueryChildren","value":false,"type":"boolean"}]'
                                    }
                                });
                                rtTypeTreeCombo.store = rtTypeStore;
                                me.down('toolbar').add(rtTypeTreeCombo, checkRtType)
                            }
                        } else {//父物料无rtType
                            rtTypeTreeCombo.parentMaterialRtType = {
                                _id: 'root',
                            };
                            rtTypeStore = Ext.create('CGP.material.store.RtType');
                            rtTypeTreeCombo.store = rtTypeStore;
                            me.down('toolbar').add(rtTypeTreeCombo, checkRtType)
                        }
                    }
                }
            });
        }
    }
});
