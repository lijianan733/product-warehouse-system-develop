/**
 * @Description: 选择bom配置的gridCombo，根据有无属性版本id进行过滤
 * @author nan
 * @date 2023/9/21
 */
Ext.define('CGP.product.view.productconfig.view.SelectBomConfigGridCombo', {
    extend: 'Ext.form.field.GridComboBox',
    alias: 'widget.select_bomconfig_gridcombo',
    matchFieldWidth: false,
    itemId: 'bomCompatibilities',
    editable: false,
    fieldLabel: i18n.getKey('bomVersions'),
    name: 'bomCompatibilities',
    multiSelect: true,
    displayField: 'configVersion',
    valueField: 'configVersion',
    width: 380,
    allowBlank: false,
    listeners: {
        expand: function (comp) {
            var toolbar = comp.picker.grid.getDockedItems('toolbar[dock="bottom"]')[0];
            if (toolbar) {
                toolbar.updateInfo();
            }
        }
    },
    labelWidth: 100,
    queryMode: 'remote',
    productConfigId: null,
    attributeVersionId: null,
    diyGetValue: function () {
        var me = this;
        var val = me.getArrayValue();
        return val;
    },
    initComponent: function () {
        var me = this;
        var filter = [{
            name: 'productConfigId',
            type: 'number',
            value: me.productConfigId
        }];
        if (me.attributeVersionId) {
            filter.push({
                name: 'versionedAttribute._id',
                type: 'string',
                value: me.attributeVersionId
            })
        }
        var bomConfigStore = Ext.create('CGP.product.view.productconfig.productbomconfig.store.ProductBomConfigStore', {
            params: {
                filter: Ext.JSON.encode(filter)
            }
        });
        var status = {'0': '删除', '1': '草稿', '3': '上线', '2': '测试'};
        me.store = bomConfigStore;
        me.gridCfg = {
            store: bomConfigStore,
            height: 300,
            width: 650,
            selType: 'checkboxmodel',
            columns: [{
                text: i18n.getKey('configVersion'),
                width: 120,
                dataIndex: 'configVersion'
            }, {
                text: i18n.getKey('schemaVersion'),
                width: 80,
                dataIndex: 'schemaVersion'
            }, {
                text: i18n.getKey('status'),
                width: 120,
                dataIndex: 'status',
                renderer: function (value, metaData, record) {
                    return status[value];
                }
            }, {
                text: i18n.getKey('builderContext'),
                width: 120,
                dataIndex: 'context'
            }, {
                text: i18n.getKey('id'),
                width: 80,
                dataIndex: 'id'
            }],
            bbar: {
                xtype: 'pagingtoolbar',
                store: bomConfigStore,
            },
            listeners: {
                select: function (model, record) {
                    var me = this;
                    var selectModel = me.getSelectionModel();
                    var records = selectModel.getSelection();
                    var toolbar = me.getDockedItems('toolbar[dock="bottom"]')[0];
                    var displayItem = toolbar.child('#displayItem');
                    for (var i = 0; i < records.length; i++) {
                        if (records[i].get('schemaVersion') != record.get('schemaVersion')) {
                            var bomComp = page.form.getComponent('bomCompatibilities');
                            selectModel.deselect(record);
                            displayItem.setText('<text style="color: #ff0000;font-weight: bold">' + '与已选bom结构版本冲突，请重选!' + '</text>');
                            var selected = selectModel.getSelection();
                            var selectedArr = [];
                            Ext.Array.each(selected, function (item) {
                                selectedArr.push(item.data);
                            });
                            bomComp.setValue(selectedArr, false);
                            break;
                        } else {
                            toolbar.updateInfo();
                        }
                    }
                }
            },
        };
        me.callParent();
    }
})