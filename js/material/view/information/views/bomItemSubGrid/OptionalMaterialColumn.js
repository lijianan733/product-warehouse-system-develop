/**
 * @Description:
 * @author nan
 * @date 2022/10/31
 */
Ext.define("CGP.material.view.information.views.bomItemSubGrid.OptionalMaterialColumn", {
    extend: 'Ext.ux.grid.column.UxArrayColumnV2',
    alias: 'widget.optionalmaterialcolumn',
    dataIndex: 'optionalMaterials',
    text: i18n.getKey('optionalMaterials'),
    flex: 1,
    sortable: false,
    itemId: 'optionalMaterials',
    maxLineCount: 3,//控制显示多少行,数值
    delimiter: ',',
    lineNumber: 3,
    showContext: function (id, title) {//自定义展示多数据时的方式
        var store = window[this.componentUUId + '_store'];
        var optionalMaterials = store.findRecord('_id', id).get('optionalMaterials');
        var materials = [];
        optionalMaterials.map(function (item) {
            materials.push(item._id);
        })
        var store = Ext.create('CGP.material.store.MaterialList', {
            autoLoad: true,
            proxy: {
                type: 'uxrest',
                url: adminPath + 'api/materials',
                extraParams: {
                    filter: '[{"name":"includeIds","value":"[' + materials.toString() + ']","type":"string"}]'
                },
                reader: {
                    type: 'json',
                    root: 'data.content'
                }
            }
        });

        var win = Ext.create('Ext.window.Window', {
            title: i18n.getKey('optional') + i18n.getKey('material'),
            layout: 'fit',
            modal: true,
            constrain: true,
            items: [
                {
                    xtype: 'grid',
                    store: store,
                    width: 800,
                    autoScroll: true,
                    minHeight: 150,
                    height: 500,
                    columns: [
                        {
                            xtype: 'atagcolumn',
                            text: i18n.getKey('id'),
                            dataIndex: '_id',
                            width: 180,
                            clickHandler: function (value, mateData, record) {
                                controller.checkMaterial(value);
                            }
                        },
                        {
                            text: i18n.getKey('name'),
                            dataIndex: 'name',
                            width: 180,
                            renderer: function (value, metadata) {
                                metadata.tdAttr = 'data-qtip="' + value + '"';
                                return value;
                            }
                        },
                        {
                            text: i18n.getKey('code'),
                            dataIndex: 'code',
                            width: 180,
                            renderer: function (value, metadata) {
                                metadata.tdAttr = 'data-qtip="' + value + '"';
                                return value;
                            }
                        },
                        {
                            text: i18n.getKey('type'),
                            dataIndex: 'type',
                            flex: 1,
                            renderer: function (value, metadata) {
                                var type;
                                if (value == 'MaterialSpu') {
                                    type = '<div style="color: green">' + i18n.getKey('SMU') + '</div>'
                                } else if (value == 'MaterialType') {
                                    type = '<div style="color: blue">' + i18n.getKey('SMT') + '</div>'
                                }
                                return type;
                            }
                        }
                    ],
                }
            ]
        }).show();
    },
    renderer: function (value) {
        console.log(value);
        var item = value;
        var parentId = '';
        var material = {};
        var url = adminPath + 'api/materials/' + item['_id'];
        var valueStr = '';
        JSAjaxRequest(url, 'GET', false, null, false, function (require, success, response) {
            var responseMessage = Ext.JSON.decode(response.responseText);
            material = responseMessage.data;
            parentId = '';
            if (material.parentMaterialType) {
                parentId = material.parentMaterialType['_id'];
            }
            valueStr = '<a style="text-decoration: none;"' +
                ' onclick="javascript:controller.checkMaterial(' + material['_id'] + ')" href="#">' +
                '' + material.name + '<' + material['_id'] + '>' + '</a>';
        });
        return valueStr;
    }
});
