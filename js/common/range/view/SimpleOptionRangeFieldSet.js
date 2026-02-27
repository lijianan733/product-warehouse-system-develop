/**
 * @Description:
 * @author nan
 * @date 2024/10/23
 */
Ext.Loader.syncRequire(['CGP.attribute.model.AttributeOption'])
Ext.define('CGP.common.range.view.SimpleOptionRangeFieldSet', {
    alias: 'widget.simple_option_range_fieldset',
    extend: 'Ext.ux.form.field.UxFieldSet',
    defaults: {
        width: '100%',
    },
    skuAttribute: null,
    diySetValue: function (data) {
        var me = this;
        var grid = me.getComponent('grid');
        var checkbox = me.getComponent('checkbox');
        if (grid) {
            if (data) {
                var ids = [];
                data.options.map(function (item) {
                    ids.push(item.id);
                });
                var records = [];
                grid.store.data.items.forEach(function (record) {
                    if (Ext.Array.contains(ids, record.getId())) {
                        records.push(record);
                    }
                });
                grid.getSelectionModel().select(records);
            } else {
                grid.getSelectionModel().deselectAll();
            }
        }
        if (checkbox) {
            if (data) {
                checkbox.setValue({
                    value: data.options
                })
            } else {
                checkbox.setValue();
            }
        }
    },
    diyGetValue: function () {
        var me = this;
        var grid = me.getComponent('grid');
        var checkbox = me.getComponent('checkbox');
        var arr = [];
        if (grid) {
            var selections = grid.getSelectionModel().getSelection();
            selections.forEach(function (item) {
                arr.push(item.getData());
            });
        } else {
            arr = checkbox.getValue();
            arr = arr.value;
        }
        return {
            clazz: 'MultiContinousConstraintRange',
            type: 'MultiContinousConstraintRange',
            options: arr
        }
    },
    isValid: function () {
        return true;
    },
    initComponent: function () {
        var me = this;
        /*        {
                    "id": 50494897,
                    "clazz": "com.qpp.cgp.domain.attribute.AttributeOption",
                    "createdDate": 1694076387827,
                    "createdBy": "712478",
                    "modifiedDate": 1694076387828,
                    "name": "both sides",
                    "sortOrder": 0,
                    "imageUrl": "",
                    "value": "both sides",
                    "displayValue": "both sides",
                    "attributeId": 50494896
                }*/
        var options = me.skuAttribute.attributeOptions || me.skuAttribute.attribute.options;
        //看选项数量如果大于10，就用grid来展示
        var checkboxItems = [];
        options.map(function (item) {
            checkboxItems.push({boxLabel: item.displayValue, name: 'value', inputValue: item.id});
        });
        if (options.length > 10) {
            me.items = [
                {
                    xtype: 'grid',
                    maxHeight: 350,
                    itemId: 'grid',
                    margin: 5,
                    selModel: Ext.create("Ext.selection.CheckboxModel", {
                        mode: 'multi',//multi,simple,single；默认为多选multi
                        checkOnly: true,
                        allowDeselect: true,//如果值true，并且mode值为单选（single）时，可以通过点击checkbox取消对其的选择
                        showHeaderCheckbox: true//如果此项为false在复选框列头将不显示.
                    }),
                    store: {
                        xtype: 'store',
                        model: 'CGP.attribute.model.AttributeOption',
                        data: options,
                        proxy: {
                            type: 'memory'
                        }
                    },
                    columns: {
                        defaults: {
                            menuDisabled: true,
                        },
                        items: [
                            {
                                text: i18n.getKey('id'),
                                dataIndex: 'id',
                                width: 100,
                            },
                            {
                                text: i18n.getKey('displayValue'),
                                dataIndex: 'displayValue',
                                flex: 1,
                            },
                            {
                                text: i18n.getKey('value'),
                                dataIndex: 'value',
                                flex: 1,
                            },
                        ]
                    },
                }
            ];
        } else {
            me.items = [
                {
                    xtype: 'checkboxgroup',
                    fieldLabel: '选项范围',
                    layout: {
                        type: 'column'
                    },
                    defaults: {
                        margin: '0 50 0 0'
                    },
                    vertical: true,
                    itemId: 'checkbox',
                    items: checkboxItems
                },
            ];
        }
        me.callParent();
    }
})