/**
 * Created by nan on 2021/9/7
 */
Ext.Loader.syncRequire([
    'CGP.pcresourcelibrary.store.ResourceStore',
    'CGP.pcresourcelibrary.config.Config',
    'CGP.color.controller.Controller'
]);
Ext.define("CGP.pcresourcelibrary.view.ResourceGridCombo", {
    extend: 'Ext.form.field.GridComboBox',
    alias: 'widget.resourcegridcombo',
    valueField: '_id',
    valueType: 'idReference',
    displayField: 'display',
    editable: false,
    matchFieldWidth: false,
    multiSelect: false,
    resourceType: null,

    initComponent: function () {
        var me = this;
        var url = '';
        var IPCResourceType = CGP.pcresourcelibrary.config.Config.IPCResourceType;
        IPCResourceType.forEach(function (item) {
            if (item.value == me.resourceType) {
                url = item.url;
            }
        });
        var colorController = Ext.create('CGP.color.controller.Controller');
        me.store = Ext.create('CGP.pcresourcelibrary.store.ResourceStore', {
            params: {
                filter: Ext.JSON.encode([{
                    name: 'clazz',
                    type: 'string',
                    value: me.resourceType
                }])
            }
        });
        me.filterCfg = {
            layout: {
                type: 'column',
                columns: 2
            },
            defaults: {
                labelAlign: 'right',
                layout: 'anchor',
                margin: '5 25',
                labelWidth: 50
            },
            items: [
                {
                    name: '_id',
                    xtype: 'textfield',
                    isLike: false,
                    fieldLabel: i18n.getKey('id'),
                    itemId: 'id'
                },
                {
                    name: 'clazz',
                    xtype: 'hiddenfield',
                    hidden: true,
                    fieldLabel: i18n.getKey('clazz'),
                    itemId: 'clazz',
                    value: me.resourceType
                },
            ]
        };
        me.store.model.getProxy();
        me.store.model.proxy.url = url;
        me.gridCfg = {
            height: 400,
            width: 670,
            columns: [
                {
                    xtype: 'rownumberer',
                    width: 30,
                },
                {
                    dataIndex: '_id',
                    text: i18n.getKey('id'),
                    flex: 1
                },
                {
                    dataIndex: 'name',
                    flex: 2,
                    text: i18n.getKey('name')
                },
                {
                    dataIndex: 'description',
                    text: i18n.getKey('description'),
                    flex: 2
                },
                {
                    text: i18n.getKey('thumbnail'),
                    dataIndex: 'thumbnail',
                    xtype: 'componentcolumn',
                    width: 120,
                    renderer: function (value, mateData, record) {
                        var clazz = record.get('clazz');
                        if (clazz == 'com.qpp.cgp.domain.pcresource.color.RGBColor' ||
                            clazz == 'com.qpp.cgp.domain.pcresource.color.CMYKColor' ||
                            clazz == 'com.qpp.cgp.domain.pcresource.color.SpotColor') {
                            var colorClazz = clazz;
                            var data = record.raw;
                            if (colorClazz == 'com.qpp.cgp.domain.pcresource.color.RGBColor') {
                                var color = '#' + JSGetHEx(data['r']) + JSGetHEx(data['g']) + JSGetHEx(data['b']) + '';
                                color = color.toLocaleUpperCase();
                                color = ('<a class=colorpick style="background-color:' + color + '"></a>' + color);
                                return color;
                            } else if (colorClazz == 'com.qpp.cgp.domain.pcresource.color.CMYKColor') {
                                var RGBColor = data['displayColor'];
                                var color = '#' + JSGetHEx(RGBColor['r']) + JSGetHEx(RGBColor['g']) + JSGetHEx(RGBColor['b']) + '';
                                color = color.toLocaleUpperCase();
                                color = ('<a class=colorpick style="background-color:' + color + '"></a>' + color);
                                return color;
                            } else if (colorClazz == 'com.qpp.cgp.domain.pcresource.color.SpotColor') {
                                return data.gray;
                            }
                        } else {
                            var imageName = record.raw['thumbnail'] || record.raw['imageName'];
                            var imageUrl = imageServer + imageName;
                            if (imageUrl.indexOf('.pdf') != -1) {
                                imageUrl += '?format=jpg';
                            }
                            return {
                                xtype: 'imagedisplayfield',
                                src: imageUrl,
                                autoEl: 'div',
                                height: 50,
                                width: 50,
                                style: 'cursor: pointer',
                                title: i18n.getKey('check') + ` < ${imageName} > ` + i18n.getKey('预览图')
                            }
                        }
                    }
                }
            ],
            bbar: {
                xtype: 'pagingtoolbar',
                store: me.store,
            }
        };
        me.callParent();
    },
    diyGetValue: function () {
        var me = this;
        return me.getArrayValue();
    },
    diySetValue: function (data) {
        var me = this;
        if (data) {
            me.setInitialValue([data._id]);
        }
    },
    getDisplayValue: function () {
        var me = this,
            dv = [];
        Ext.Object.each(me.value, function (k, v) {
            var a = v['name'] + '(' + v['_id'] + ')';
            if (!Ext.isEmpty(a))
                dv.push(a);
        });
        return dv.join(',');
    },
})