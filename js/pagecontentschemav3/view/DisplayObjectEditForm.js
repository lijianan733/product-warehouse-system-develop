/**
 * Created by nan on 2020/8/25.
 */
Ext.Loader.syncRequire([
    'CGP.pagecontentschemav3.view.ShapeConfigFieldSet',
    'CGP.pagecontentschemav3.view.TSpanFieldSet',
    'CGP.pagecontentschemav3.view.pagecontentitemplaceholders.model.ColorModel',
    'CGP.pagecontentschemav3.view.StyleFieldSet',
    'CGP.pagecontentschemav3.config.Config',
    'CGP.color.view.ColorGridCombo',
    'CGP.pagecontentschemav3.view.ColorSelector'
])
Ext.define('CGP.pagecontentschemav3.view.DisplayObjectEditForm', {
    extend: "Ext.ux.form.ErrorStrickForm",
    alias: 'widget.displayobjecteditform',
    defaults: {
        margin: '10 25 5 25',
        width: 600,
    },
    clazzReadOnly: false,
    scrollData: {
        left: 0,
        top: 0
    },
    isValidForItems: true,
    data: null,
    colorStore: null,
    isCreate: false,//是否为新建
    prePath: '',//动态尺寸参数中，指定前缀路径
    getPrePath: function () {
        //window.jsonpath.query(json,'$.preprocessItems[?(@._id=="8ab118493c4b48faa34f9930ae9f89d2")]..[?(@._id==16756460)]')
        var me = this;
        if (Ext.isEmpty(window.preprocessItemId)) {
            me.prePath = '';
        } else {
            me.prePath = `.preprocessItems[?(@._id=="${window.preprocessItemId}")]`;
        }
        return me.prePath;
    },
    diySetValue: function (data) {
        var me = this;
        var clazz = data.clazz;
        me.suspendLayouts();
        /*   var components = me.buildItems(clazz);
           me.add(components);*/
        data = me.specialDeal(data);
        me.setValue(data);
        me.resumeLayouts();
        me.doLayout();
    },
    /**
     *  获取值时特殊处理，Text和Textpath以前数据中的style字段可以为空，现在强制必须有值，
     *  以前ShapeObject中shape可以为空，现在必须有
     */
    specialDeal: function (data) {
        if (data.clazz == 'Text' || data.clazz == 'TextPath') {
            if (Ext.isEmpty(data.style)) {
                data.style = {
                    fontFamily: "Kaiti",
                    fontSize: "12"
                }
            } else {
                data.style.fontFamily = data.style.fontFamily || "Kaiti";
                data.style.fontSize = data.style.fontSize || "12";
            }
        }
        if (data.clazz == 'ShapeObject' && Ext.isEmpty(data.shape)) {
            data.shape = {
                "clazz": "Rectangle",
            };
        }
        //该组件中的contentHeight   和contentWidth字段必须存在，但是接口存null值的数据会情空，
        // 设置值时,没有这两个字段加上这两个字段
        if (data.clazz == 'MultiLineText') {
            data.contentHeight = data.contentHeight || null;
            data.contentWidth = data.contentWidth || null;
        }
        //以前所有的组件默认有scale属性，现在删除了该属性
        delete data.scale;
        return data;
    },
    buildItems: function (clazz) {
        var me = this;
        var colorStore = me.colorStore;
        var mapping = CGP.pagecontentschemav3.config.Config.mapping;
        var resource = CGP.pagecontentschemav3.config.Config.resource;
        var components = [
            {
                xtype: 'combo',
                itemId: 'clazz',
                name: 'clazz',
                editable: false,
                readOnly: me.clazzReadOnly,
                fieldLabel: resource['type'],
                valueField: 'value',
                displayField: 'display',
                value: 'Path',
                store: {
                    xtype: 'store',
                    fields: ['value', 'display'],
                    //这是所有的组件
                    data: CGP.pagecontentschemav3.config.Config.displayObjectComponentList.concat([{
                        value: 'Container',
                        display: 'Container'
                    }])
                },
                listeners: {
                    change: function (combo, newValue, oldValue) {
                        var fieldSet = combo.ownerCt;
                        for (var i = 0; i < fieldSet.items.items.length; i++) {
                            var item = fieldSet.items.items[i];
                            if (Ext.Array.contains(mapping['common'], item.itemId)) {

                            } else {
                                try {
                                    if (Ext.Array.contains(mapping[newValue], item.itemId)) {
                                        item.show();
                                        item.setDisabled(false);
                                    } else {
                                        item.hide();
                                        item.setDisabled(true);
                                    }
                                } catch (e) {
                                    Ext.Msg.alert(resource['prompt'], resource['不支持的displayObject类型']);
                                }
                            }
                        }
                    }
                }
            },
            {
                xtype: 'numberfield',
                name: '_id',
                itemId: '_id',
                hidden: true,
                fieldLabel: resource['_id']
            },
            {
                xtype: 'checkbox',
                itemId: 'readOnly',
                fieldLabel: resource['readOnly'],
                name: 'readOnly',
                checked: false
            },
            {
                xtype: 'textfield',
                name: 'description',
                itemId: 'description',
                fieldLabel: resource['description']
            },
            {
                xtype: 'combo',
                name: 'visible',
                itemId: 'visible',
                fieldLabel: resource['is'] + resource['show'],
                editable: false,
                valueField: 'value',
                displayField: 'display',
                value: true,
                store: {
                    xtype: 'store',
                    fields: ['value', 'display'],
                    data: [
                        {
                            value: true,
                            display: resource['true']
                        },
                        {
                            value: false,
                            display: resource['false']
                        }
                    ]
                }
            },
            {
                xtype: 'numberfield',
                name: 'alpha',
                itemId: 'alpha',
                tipInfo: '值必须是介于 0.0(完全透明) 与 1.0(不透明)之间的数字',
                //hidden: true,
                fieldLabel: resource['alpha'],
                minValue: 0,
                maxValue: 1
            },
            {
                xtype: 'arraydatafield',
                name: 'tags',
                itemId: 'tags',
                rows: 1,
                height: 50,
                grow: true,
                maxHeight: 100,
                resultType: 'Array',
                allowChangSort: true,
                fieldLabel: resource['标签组'],
                emptyText: '值为一数组,如：["id","color"]',
                tipInfo: '标签包含Embroidery时,文本相关displayObject<br>的style中字体会被默认设置为AllegraScript',
                optionalData: [
                    {display: 'Embroidery', value: 'Embroidery'},
                    {display: 'customElement 4C', value: 'customElement 4C'}
                ],
                listeners: {
                    //PCS打标签Embroidery后，字体默认选中“Allegra Script”
                    change: function () {
                        var field = this;
                        var value = field.getValue();
                        if (value && Ext.Array.contains(value, 'Embroidery')) {
                            var styleFiled = field.ownerCt.getComponent('style');
                            //启用中
                            if (styleFiled.hidden == false) {
                                var fontFamily = styleFiled.getComponent('fontFamily');
                                fontFamily.setValue({
                                    clazz: "com.qpp.cgp.domain.common.font.Font",
                                    displayName: "Allegra Script",
                                    fontFamily: "AllegraScript",
                                    _id: "5787851"
                                });
                            }
                        }
                    }
                }
            },
            {
                xtype: 'numberfield',
                name: 'x',
                itemId: 'x',
                allowBlank: false,
                fieldLabel: resource['x'],
                emptyText: '偏移量（x,y）四舍五入',
                submitEmptyText: false
            },
            {
                xtype: 'numberfield',
                name: 'y',
                itemId: 'y',
                allowBlank: false,
                fieldLabel: resource['y'],
                emptyText: '偏移量（x,y）四舍五入',
                submitEmptyText: false
            },
            {
                xtype: 'numberfield',
                name: 'width',
                itemId: 'width',
                minValue: 0,
                allowBlank: false,
                fieldLabel: resource['width'],
                emptyText: 'width，height向上取整',
                submitEmptyText: false,
                listeners: {
                    change: function (textfield, newValue, oldValue) {
                        var imageWidth = textfield.ownerCt.getComponent('imageWidth');
                        imageWidth.setValue(newValue);
                    }
                }
            },
            {
                xtype: 'numberfield',
                name: 'height',
                minValue: 0,
                itemId: 'height',
                allowBlank: false,
                fieldLabel: resource['height'],
                emptyText: 'width，height向上取整',
                submitEmptyText: false,
                listeners: {
                    change: function (textfield, newValue, oldValue) {
                        var imageHeight = textfield.ownerCt.getComponent('imageHeight');
                        imageHeight.setValue(newValue);
                    }
                }
            },
            {
                xtype: 'numberfield',
                name: 'rotation',
                itemId: 'rotation',
                fieldLabel: resource['rotation']
            },
            {
                xtype: 'numberfield',
                name: 'scale',
                itemId: 'scale',
                allowDecimals: true,
                value: 1,
                minValue: 0,
                allowBlank: true,
                tipInfo: '缩放比例,1代表原始尺寸',
                fieldLabel: resource['scale']
            },
            {
                xtype: 'numberfield',
                name: 'zIndex',
                itemId: 'zIndex',
                allowDecimals: false,
                minValue: 0,
                allowBlank: true,
                tipInfo: '该值较大的配置将叠放在该值较小的配置之上',
                fieldLabel: resource['zIndex']
            },
            {
                xtype: 'shapeconfigfieldset',
                name: 'clipPath',
                itemId: 'clipPath',
                title: 'clipPath',
                onlySubProperty: true,
                fieldLabel: resource['clipPath'],
            },
            {
                //该字段有两种类型,string和itextContent，后一种暂时不实现
                xtype: 'textfield',
                name: 'text',
                itemId: 'text',
                fieldLabel: resource['text'],
                title: 'text',
            },
            {
                xtype: 'combo',
                name: 'type',
                itemId: 'type',
                fieldLabel: resource['technology'] + resource['type'],
                editable: false,
                valueField: 'value',
                displayField: 'display',
                store: {
                    xtype: 'store',
                    fields: ['value', 'display'],
                    data: [
                        {
                            value: 'Embroidery',
                            display: resource['刺绣']
                        },
                        {
                            value: 'Printing',
                            display: resource['print']
                        }
                    ]
                }
            },
            {
                xtype: 'numberfield',
                minValue: 0,
                name: 'contentWidth',
                itemId: 'contentWidth',
                fieldLabel: resource['contentWidth'],
            },
            {
                xtype: 'numberfield',
                minValue: 0,
                name: 'contentHeight',
                itemId: 'contentHeight',
                fieldLabel: resource['contentHeight'],
            },
            {
                xtype: 'uxfieldcontainer',
                minValue: 0,
                name: 'padding',
                itemId: 'padding',
                labelAlign: 'left',
                fieldLabel: resource['padding'],
                defaults: {
                    xtype: 'numberfield',
                    minValue: 0,
                    margin: '0 5',
                    flex: 1,
                },
                layout: 'hbox',
                items: [
                    {
                        name: 'top',
                        emptyText: 'top'
                    },
                    {
                        name: 'right',
                        emptyText: 'right'
                    },
                    {
                        name: 'bottom',
                        emptyText: 'bottom'
                    },
                    {
                        name: 'left',
                        emptyText: 'left'
                    },
                ],
                tipInfo: '方向:上 右 下 左',
                diyGetValue: function () {
                    var me = this;
                    var data = me.getValue();
                    return [data.top ?? 0, data.right ?? 0, data.bottom ?? 0, data.left ?? 0];
                },
                diySetValue: function (data) {
                    var me = this;
                    if (data) {
                        var data = {
                            top: data[0],
                            right: data[1],
                            bottom: data[2],
                            left: data[3]
                        };
                        me.setValue(data);
                    }
                }
            },
            {
                xtype: 'textfield',
                name: 'textFileName',
                itemId: 'textFileName',
                fieldLabel: resource['textFileName']
            },
            {
                xtype: 'shapeconfigfieldset',
                name: 'path',
                itemId: 'path',
                title: 'path',
                clazzReadOnly: true,
                onlySubProperty: true,
                listeners: {
                    afterrender: function () {
                        var fieldset = this;
                        var clazz = fieldset.getComponent('clazz');
                        clazz.setValue('Path');
                    }
                },
                fieldLabel: resource['path']
            },
            {
                xtype: 'stylefieldset',
                name: 'style',
                itemId: 'style',
                title: 'style',
            },
            {
                xtype: 'numberfield',
                fieldLabel: resource['originalWidth'],
                name: 'originalWidth',
                itemId: 'originalWidth',
            },
            {
                xtype: 'numberfield',
                fieldLabel: resource['originalHeight'],
                name: 'originalHeight',
                itemId: 'originalHeight',
            },
            {
                xtype: 'textfield',
                fieldLabel: resource['printFile'],
                name: 'printFile',
                allowBlank: true,
                itemId: 'printFile',
                emptyText: '全路径地址,http://*****/file/****.png或文件名,****.*'
            },
            {
                xtype: 'fileuploadv2',
                fieldLabel: resource['imageName'],
                name: 'imageName',
                valueUrlType: 'part',
                itemId: 'imageName',
                allowBlank: false,
                allowFileType: ['image/*', 'application/pdf']
            },
            {
                xtype: 'fileuploadv2',
                fieldLabel: resource['imageName'],
                name: 'imageName',
                valueUrlType: 'part',
                itemId: 'PictureImageName',
                allowBlank: true,
                allowFileType: ['image/*', 'application/pdf']
            },
            {
                xtype: 'combo',
                name: 'displayName',
                itemId: 'displayName',
                editable: true,
                valueField: 'value',
                displayField: 'display',
                fieldLabel: resource['displayName'],
                store: {
                    xtype: 'store',
                    fields: ['value', 'display'],
                    data: [
                        {
                            value: 'PRINT_TYPE',
                            display: 'PRINT_TYPE'
                        }
                    ]
                }

            },
            {
                name: 'contentTransform',
                xtype: 'uxfieldset',
                itemId: 'contentTransform',
                title: resource['contentTransform'],
                legendItemConfig: {
                    disabledBtn: {
                        isUsable: false,
                        hidden: false,
                        disabled: false,
                    }
                },
                layout: {
                    type: 'table',
                    columns: 2
                },
                diyGetValue: function () {
                    var me = this;
                    if (me.legend.getComponent('disabledBtn').isUsable == false) {
                        return null;
                    } else {
                        var result = [];
                        for (var i = 0; i < me.items.items.length; i++) {
                            result.push(me.items.items[i].getValue());
                        }
                        return result;
                    }
                },
                diySetValue: function (data) {
                    var me = this;
                    me.suspendLayouts();
                    var disabledBtn = me.legend.getComponent('disabledBtn');
                    if (data) {
                        for (var i = 0; i < me.items.items.length; i++) {
                            me.items.items[i].setValue(data[i]);
                        }
                        disabledBtn.isUsable = false;
                        disabledBtn.handler();
                    } else {
                        disabledBtn.isUsable = true;
                        disabledBtn.handler();
                    }
                    me.resumeLayouts();
                    me.updateLayout();
                },
                defaults: {
                    xtype: 'numberfield',
                    allowBlank: false,
                    decimalPrecision: 4,
                    labelWidth: 50,
                    labelAlign: 'right',
                    flex: 1
                },
                items: [
                    {
                        fieldLabel: "A",
                        margin: '0 0 0 100'
                    },
                    {
                        fieldLabel: "B"
                    },
                    {
                        fieldLabel: "C",
                        margin: '0 0 0 100'

                    },
                    {
                        fieldLabel: "D"
                    },
                    {
                        fieldLabel: "E",
                        margin: '0 0 0 100'
                    },
                    {
                        fieldLabel: "F"
                    }
                ]
            },
            {
                name: 'transform',
                xtype: 'uxfieldset',
                itemId: 'transform',
                title: resource['transform'],
                legendItemConfig: {
                    disabledBtn: {
                        isUsable: false,
                        hidden: false,
                        disabled: false,
                    },
                    deleteBtn: {
                        hidden: false,
                        disabled: false,
                        componentCls: false,
                        text: '写入工具',
                        tooltip: '内容转换_写入工具',
                        iconCls: 'icon_tool',
                        ui: 'default-toolbar-small',
                        getQueryValue: function (queryData, uxfieldset) {
                            let me = this,
                                controller = Ext.create('CGP.pagecontentschemav3.controller.Controller'),
                                url = DSServerPath + 'api/utils/transform/matrix/simple';

                            controller.asyncEditQuery(url, queryData, false, function (require, success, response) {
                                if (success) {
                                    var responseText = Ext.JSON.decode(response.responseText);
                                    if (responseText.success) {
                                        const data = responseText.data;
                                        uxfieldset.diySetValue(data);
                                    }
                                }
                            }, true)
                        },
                        handler: function (btn) {
                            const me = btn.ownerCt.ownerCt,
                                controller = Ext.create('CGP.pagecontentschemav3.controller.Controller');

                            controller.createEditWindow(btn.getQueryValue, me);
                        }
                    },
                    tipInfoBtn: {
                        hidden: false,
                        disabled: false,
                        tooltip: 'A 水平缩放 ' +
                            'B 水平拉伸<br>' +
                            'C 垂直拉伸 ' +
                            'D 垂直缩放<br>' +
                            'E 水平位移 ' +
                            'F 垂直位移'
                    }
                },
                layout: {
                    type: 'table',
                    columns: 2
                },
                diyGetValue: function () {
                    var me = this;
                    if (me.legend.getComponent('disabledBtn').isUsable == false) {
                        return null;
                    } else {
                        var result = [];
                        for (var i = 0; i < me.items.items.length; i++) {
                            result.push(me.items.items[i].getValue());
                        }
                        return result;
                    }
                },
                diySetValue: function (data) {
                    var me = this;
                    me.suspendLayouts();
                    var disabledBtn = me.legend.getComponent('disabledBtn');
                    if (data) {
                        for (var i = 0; i < me.items.items.length; i++) {
                            me.items.items[i].setValue(data[i]);
                        }
                        disabledBtn.isUsable = false;
                        disabledBtn.handler();
                    } else {
                        me.reset();
                        disabledBtn.isUsable = true;
                        disabledBtn.handler();
                    }

                    me.resumeLayouts();
                    me.updateLayout();
                },
                defaults: {
                    xtype: 'numberfield',
                    allowBlank: false,
                    labelWidth: 50,
                    decimalPrecision: 4,
                    labelAlign: 'right',
                    flex: 1
                },
                items: [
                    {
                        fieldLabel: "A",
                        margin: '0 0 0 100',
                    },
                    {
                        fieldLabel: "B",
                    },
                    {
                        fieldLabel: "C",
                        margin: '0 0 0 100',
                    },
                    {
                        fieldLabel: "D",
                    },
                    {
                        fieldLabel: "E",
                        margin: '0 0 0 100',
                    },
                    {
                        fieldLabel: "F",
                    }
                ]
            },
            {
                xtype: 'textfield',
                name: 'originalFileName',
                itemId: 'originalFileName',
                fieldLabel: resource['oringinal FileName']
            },
            {
                xtype: 'textfield',
                name: 'templateConfigGroupId',
                itemId: 'templateConfigGroupId',
                fieldLabel: resource['templateConfig GroupId']
            },
            {
                xtype: 'tspanfieldset',
                name: 'placeholder',
                itemId: 'placeholder',
                title: resource['placeholder']
            },
            {
                xtype: 'numberfield',
                name: 'imageWidth',
                itemId: 'imageWidth',
                fieldLabel: resource['imageWidth'],
                emptyText: 'width，height向上取整',
                submitEmptyText: false
            },
            {
                xtype: 'numberfield',
                name: 'imageHeight',
                itemId: 'imageHeight',
                fieldLabel: resource['imageHeight'],
                emptyText: 'width，height向上取整',
                submitEmptyText: false
            },
            {
                xtype: 'shapeconfigfieldset',
                name: 'shape',
                itemId: 'shape',
                title: resource['shape'],
                collapsed: false,
                collapsible: false,
                legendItemConfig: {
                    disabledBtn: {
                        isUsable: true,
                        hidden: true,
                        disabled: false,
                    }
                },
            },
            {
                xtype: 'uxfieldset',
                name: 'fillStyle',
                itemId: 'fillStyle',
                title: resource['fillStyle'],
                defaults: {
                    allowBlank: true,
                    width: '100%'
                },
                legendItemConfig: {
                    disabledBtn: {
                        isUsable: false,
                        hidden: false,
                        disabled: false,
                    }
                },
                mapping: {
                    'common': [],
                    'SolidColor': [
                        'color', 'alpha'
                    ],
                    'BitmapFill': [
                        'alpha', 'fillMode', 'matrix', 'rotation', 'scaleX', 'scaleY', 'smooth', 'source', 'transformX', 'transformY', 'x', 'y']
                },
                diyGetValue: function () {
                    var me = this;
                    if (me.legend.getComponent('disabledBtn').isUsable == false) {
                        return null;
                    } else {
                        return me.getValue();
                    }
                },
                diySetValue: function (data) {
                    var me = this;
                    me.suspendLayouts();
                    var disabledBtn = me.legend.getComponent('disabledBtn');
                    if (data) {
                        me.setValue(data);
                        disabledBtn.isUsable = false;
                        disabledBtn.handler();
                    } else {
                        me.reset();
                        disabledBtn.isUsable = true;
                        disabledBtn.handler();
                    }
                    me.resumeLayouts();
                    me.updateLayout();
                },
                items: [
                    {
                        xtype: 'combo',
                        fieldLabel: resource['clazz'],
                        itemId: 'clazz',
                        name: 'clazz',
                        editable: false,
                        readOnly: true,
                        valueField: 'value',
                        displayField: 'display',
                        value: 'SolidColor',
                        store: {
                            xtype: 'store',
                            fields: ['value', 'display'],
                            data: [
                                {
                                    value: 'SolidColor',
                                    display: 'SolidColor'
                                },
                                {
                                    value: 'BitmapFill',
                                    display: 'BitmapFill'
                                }
                            ]
                        },
                        listeners: {
                            change: function (combo, newValue, oldValue) {
                                var fieldSet = combo.ownerCt;
                                for (var i = 0; i < fieldSet.items.items.length; i++) {
                                    var item = fieldSet.items.items[i];
                                    if (Ext.Array.contains(mapping['common'], item.itemId)) {

                                    } else if (Ext.Array.contains(mapping[newValue], item.itemId)) {
                                        item.show();
                                        item.setDisabled(false);
                                    } else {
                                        item.hide();
                                        item.setDisabled(true);
                                    }
                                }
                            }
                        }
                    },
                    /*     {
                             //这个颜色他们要10进制表示
                             xtype: 'numberfield',
                             fieldLabel: resource['color'] + '(十进制值)',
                             itemId: 'color',
                             maxValue: 255255255,
                             minValue: 0,
                             name: 'color',
                             tipInfo: '十进制的颜色值'
                         },
     */
                    {
                        xtype: 'color_selector',
                        fieldLabel: resource['color'] + '(十进制值)',
                        itemId: 'color',
                        name: 'color',
                    },

                    {
                        xtype: 'numberfield',
                        fieldLabel: resource['alpha'],
                        itemId: 'alpha',
                        name: 'alpha',
                        tipInfo: '值必须是介于 0.0(完全透明) 与 1.0(不透明)之间的数字',
                        value: 1,
                        decimalPrecision: 1,
                        allowDecimals: true,
                        maxValue: 1,
                        minValue: 0
                    },
                ],
            },
            {
                xtype: 'uxfieldset',
                name: 'strokeStyle',
                itemId: 'strokeStyle',
                title: resource['strokeStyle'],
                legendItemConfig: {
                    disabledBtn: {
                        isUsable: false,
                        hidden: false,
                        disabled: false,
                    }
                },
                defaults: {
                    allowBlank: true,
                    width: '100%'
                },
                diyGetValue: function () {
                    var me = this;
                    if (me.legend.getComponent('disabledBtn').isUsable == false) {
                        return null;
                    } else {
                        return me.getValue();
                    }
                },
                diySetValue: function (data) {
                    var me = this;
                    me.suspendLayouts();
                    var disabledBtn = me.legend.getComponent('disabledBtn');
                    if (data) {
                        me.setValue(data);
                        disabledBtn.isUsable = false;
                        disabledBtn.handler();
                    } else {
                        me.reset();
                        disabledBtn.isUsable = true;
                        disabledBtn.handler();
                    }
                    me.resumeLayouts();
                    me.updateLayout();
                },
                items: [
                    {
                        xtype: 'combo',
                        fieldLabel: resource['clazz'],
                        itemId: 'clazz',
                        name: 'clazz',
                        editable: false,
                        readOnly: true,
                        valueField: 'value',
                        displayField: 'display',
                        value: 'SolidColorStroke',
                        store: {
                            xtype: 'store',
                            fields: ['value', 'display'],
                            data: [
                                {
                                    value: 'SolidColorStroke',
                                    display: 'SolidColorStroke'
                                },
                                {
                                    value: 'BitmapFill',
                                    display: 'BitmapFill'
                                },
                            ]
                        }
                    },
                    {
                        xtype: 'color_selector',
                        itemId: 'color',
                        name: 'color',
                    },
                    {
                        xtype: 'numberfield',
                        fieldLabel: resource['width'],
                        itemId: 'width',
                        name: 'width',
                        minValue: 0
                    },
                    {
                        xtype: 'numberfield',
                        fieldLabel: resource['alpha'],
                        itemId: 'alpha',
                        name: 'alpha',
                        minValue: 0
                    },
                    {
                        name: 'dash',
                        itemId: 'dash',
                        xtype: 'arraydatafield',
                        allowChangSort: false,
                        tipInfo: '[10]，代表虚线长度和间隙都是10，[10，5]代表虚线长度是10，间隙是5，[10，5，15]代表虚线长度是10，间隙是5，虚线长度是15，以此重复。',
                        allowBlank: true,
                        resultType: 'Array',
                        fieldLabel: i18n.getKey('dash'),
                        diyInputComponent: {
                            xtype: 'numberfield',
                            width: 200,
                            margin: '10 10 10 10',
                            name: 'value',
                            minValue: 0
                        }
                    }, {
                        xtype: 'textfield',
                        fieldLabel: resource['caps'],
                        itemId: 'caps',
                        name: 'caps',
                    }, {
                        xtype: 'textfield',
                        fieldLabel: resource['joints'],
                        itemId: 'joints',
                        name: 'joints',
                    }, {
                        xtype: 'numberfield',
                        fieldLabel: resource['miterLimit'],
                        itemId: 'miterLimit',
                        name: 'miterLimit',
                    }
                ]
            },
            {
                xtype: 'combo',
                itemId: 'horizontalAlign',
                name: 'horizontalAlign',
                editable: false,
                haveReset: true,
                fieldLabel: resource['horizontalAlign'],
                valueField: 'value',
                displayField: 'display',
                store: {
                    xtype: 'store',
                    fields: ['value', 'display'],
                    data: [
                        {
                            value: 'Left',
                            display: 'Left'
                        },
                        {
                            value: 'Center',
                            display: 'Center'
                        },
                        {
                            value: 'Right',
                            display: 'Right'
                        }
                    ]
                },
            },
            {
                xtype: 'combo',
                itemId: 'verticalAlign',
                name: 'verticalAlign',
                editable: false,
                haveReset: true,
                fieldLabel: resource['verticalAlign'],
                valueField: 'value',
                displayField: 'display',
                store: {
                    xtype: 'store',
                    fields: ['value', 'display'],
                    data: [
                        {
                            value: 'Top',
                            display: 'Top'
                        },
                        {
                            value: 'Center',
                            display: 'Center'
                        },
                        {
                            value: 'Bottom',
                            display: 'Bottom'
                        }
                    ]
                },
            },

        ];
        return components;
    },
    /**
     * 为指定组件添加额外组件功能
     */
    addExtraComponent: function (item) {
        var form = this;
        var isCreate = form.isCreate;
        //pcs预处理的是否新建
        if (window.preprocessItemId == -1) {
            isCreate = true;
        }
        var needAddItem = ['x', 'y', 'width', 'height', 'imageWidth', 'imageHeight', 'imageName', 'PictureImageName'];
        return item.map(function (item) {
            item.isCreate = isCreate;
            if (Ext.Array.contains(needAddItem, item.itemId)) {
                if (item.itemId == 'imageName' || item.itemId == 'PictureImageName') {
                    //图片专门用FileNameValue
                    item.plugins = [{
                        ptype: 'extra_component',
                        clazz: 'com.qpp.cgp.domain.bom.dynamic.FileNameValue',
                        valueType: 'String',
                        isCreate: isCreate,
                        getCurrentPath: function () {
                            var _id = form.getComponent('_id').getValue();
                            if (_id) {
                                return {
                                    attributePath: `$${form.getPrePath()}..[?(@._id==${_id})]`,
                                    property: item.name
                                }
                            } else {
                                return '';
                            }
                        }
                    }];
                } else {
                    item.plugins = [{
                        ptype: 'extra_component',
                        clazz: 'com.qpp.cgp.domain.bom.dynamic.ExpressionValue',
                        valueType: (item.xtype == 'numberfield' ? 'Number' : 'String'),
                        isCreate: isCreate,
                        getCurrentPath: function () {
                            var _id = form.getComponent('_id').getValue();
                            if (_id) {
                                return {
                                    attributePath: `$${form.getPrePath()}..[?(@._id==${_id})]`,
                                    property: item.name
                                }
                            } else {
                                return '';
                            }
                        }
                    }];
                }
            }
            return item;
        });
    },
    initComponent: function () {
        var me = this;
        me.colorStore = Ext.data.StoreManager.get('colorStore') || Ext.create('CGP.color.store.ColorStore', {
            storeId: 'colorStore',
            model: 'CGP.pagecontentschemav3.view.pagecontentitemplaceholders.model.ColorModel',
            params: {
                filter: Ext.JSON.encode([{
                    name: 'clazz',
                    type: 'string',
                    value: 'com.qpp.cgp.domain.common.color.RgbColor'
                }])
            }
        });
        me.tbar = {
            hidden: !window.enablePCSElementsDynamic,
            items: [
                {
                    xtype: 'button',
                    text: 'DyAttributeGroup设置',
                    width: 160,
                    margin: '0 5',
                    itemId: 'dyAttributeGroup',//有业务作用
                    handler: function (btn) {
                        var form = btn.ownerCt.ownerCt;
                        var _id = form.getComponent('_id').getValue();
                        var win = Ext.create('CGP.pagecontentschemav3.view.DyAttributeGroupWin', {
                            pcsContextStore: Ext.data.StoreManager.get('pcsContextStore'),
                            selectorPath: `$${form.getPrePath()}..[?(@._id==${_id})]`,
                        });
                        win.show();
                    }
                }
            ],
            listeners: {
                afterrender: function () {
                    var me = this;
                    var form = me.ownerCt;
                    setTimeout(function () {
                        //如果是新建，就不显示,编辑时，设置值的操作，在渲染后，故得等待一段时间
                        if (form.isCreate == true) {
                            me.hide();
                        }
                        if (window.preprocessItemId - 1) {
                            me.hide();
                        }
                    }, 250);
                }
            }
        };
        me.items = me.addExtraComponent(me.buildItems());
        me.callParent();
    },
})

