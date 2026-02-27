/**
 * Created by admin on 2020/7/9.
 */
Ext.define("CGP.compose.jobconfig.view.jobimpressionconfig.view.sheetconfig.view.templatelayoutconfig.GridLayoutElement", {
    extend: 'Ext.ux.form.ErrorStrickForm',
    requires: [
        'CGP.compose.jobconfig.view.jobimpressionconfig.view.sheetconfig.view.templatelayoutconfig.LayoutExpression',
        'CGP.compose.jobconfig.view.jobimpressionconfig.view.sheetconfig.view.templatelayoutconfig.ComposingElements',
        'CGP.compose.pageconfig.model.PageConfigModel',
        'CGP.compose.jobconfig.view.jobimpressionconfig.view.component.ElementOverlapField'
    ],
    layout: {
        type: 'table',
        columns: 2
    },
    fieldDefaults: {
        labelAlign: 'right',
        width: 380,
        labelWidth: 120,
        msgTarget: 'side'
    },
    padding: '0 20 20',
    autoScroll: true,
    scroll: 'vertical',
    border: false,
    data: null,
    initComponent: function () {
        var me = this;
        var elmentStore = Ext.data.StoreManager.get('composingElStore');
        me.items = [
            {
                xtype: 'textfield',
                name: 'name',
                fieldLabel: i18n.getKey('name'),
                itemId: 'name',
                allowBlank: false
            },
            {
                xtype: 'composingelements',
                name: 'elementTypeId',
                fieldLabel: i18n.getKey('elementTypeId'),
                itemId: 'elementTypeId',
                displayField: 'name',
                valueField: '_id',
                multiSelect: false,
                allowBlank: false,
                editable: false,
                store: elmentStore,
                diySetValue: function (url) {
                    var me = this;
                    JSAjaxRequest(url, 'GET', true, null, false, function (require, success, response) {
                        if (success) {
                            var responseText = Ext.JSON.decode(response.responseText);
                            me.setValue(responseText.data);
                        }
                    });
                },
                gotoConfigHandler: function () {
                    //根据记录的clazz跳转到不同的管理页
                    var value = this.getSubmitValue()[0];
                    var clazz = Object.values(this.getValue())[0].clazz;
                    var elementType = clazz == 'com.qpp.page.page.config.UnifiedPageConfig' ? 'PAGE' : 'SIGNATURE';
                    if (elementType == 'PAGE') {
                        JSOpen({
                            id: 'pageconfigpage',
                            url: path + 'partials/compose/pageconfig/main.html?_id=' + value,
                            title: i18n.getKey('pageConfig'),
                            refresh: true
                        })
                    } else if (elementType == 'SIGNATURE') {
                        JSOpen({
                            id: 'signaturepage',
                            url: path + 'partials/compose/signature/main.html?_id=' + value,
                            title: i18n.getKey('signatureType'),
                            refresh: true
                        })
                    }
                },
            },
            {
                xtype: 'expcombo',
                itemId: 'contentTypeSortOrderExpression',
                name: 'contentTypeSortOrderExpression',
                fieldLabel: i18n.getKey('contentSortOrder'),
                allowBlank: false,
                value: 'default',
                expressions: {
                    default: "function expression(context){return 1;}",
                    custom: "function expression(context){return context.context.page.sortOrder+1;}"
                }
            },
            {
                xtype: 'combo',
                itemId: 'isDirectionMustUnity',
                name: 'isDirectionMustUnity',
                fieldLabel: i18n.getKey('isDirectionMustUnity'),
                store: Ext.create('Ext.data.Store', {
                    fields: ['value', 'displayName'],
                    data: [
                        {"value": "true", "displayName": i18n.getKey('true')},
                        {"value": "false", "displayName": i18n.getKey('false')}
                    ]
                }),
                queryMode: 'local',
                displayField: 'displayName',
                valueField: 'value',
                value: 'true',
                allowBlank: false,
                editable: false
            },
            {
                xtype: 'numberfield',
                name: 'bleedWidth',
                fieldLabel: i18n.getKey('bleedWidth'),
                itemId: 'bleedWidth',
                value: 0,
                allowBlank: false
            },
            {
                xtype: 'numberfield',
                name: 'elementAngleLineToPageDistance',
                fieldLabel: i18n.getKey('elementAngleLineToPageDistance'),
                itemId: 'elementAngleLineToPageDistance',
                value: 0,
                allowBlank: false
            },
            {
                xtype: 'expcombo',
                itemId: 'angleLineExpression',
                name: 'angleLineExpression',
                fieldLabel: i18n.getKey('angleLineExpression'),
                value: "",
                expressions: {
                    null: '',
                    default: "function expression(context){var page=context.context.page;var angleLineWidth=0.5;var angleLineHeight=35.43;var bleedWidth=35.43;var angleLineToPageDistance=0;var angleLineTemplate={strokeWidth:angleLineWidth,stroke:'black'};var x=page.x;var y=page.y;var pageWidth=page.width;var pageHeight=page.height;var top1={x1:x+bleedWidth,x2:x+bleedWidth,y1:y-angleLineToPageDistance,y2:y-angleLineHeight-angleLineToPageDistance,position:'top'};var top2={x1:x+pageWidth-bleedWidth,x2:x+pageWidth-bleedWidth,y1:y-angleLineToPageDistance,y2:y-angleLineHeight-angleLineToPageDistance,position:'top'};var left1={x1:x-angleLineToPageDistance,x2:x-angleLineToPageDistance-angleLineHeight,y1:y+bleedWidth,y2:y+bleedWidth,position:'left'};var left2={x1:x-angleLineToPageDistance,x2:x-angleLineToPageDistance-angleLineHeight,y1:y+pageHeight-bleedWidth,y2:y+pageHeight-bleedWidth,position:'left'};var right1={x1:x+pageWidth+angleLineToPageDistance,x2:x+pageWidth+angleLineToPageDistance+angleLineHeight,y1:y+bleedWidth,y2:y+bleedWidth,position:'right'};var right2={x1:x+pageWidth+angleLineToPageDistance,x2:x+pageWidth+angleLineToPageDistance+angleLineHeight,y1:y+pageHeight-bleedWidth,y2:y+pageHeight-bleedWidth,position:'right'};var bottom1={x1:x+bleedWidth,x2:x+bleedWidth,y1:y+pageHeight+angleLineToPageDistance,y2:y+pageHeight+angleLineToPageDistance+angleLineHeight,position:'bottom'};var bottom2={x1:x+pageWidth-bleedWidth,x2:x+pageWidth-bleedWidth,y1:y+pageHeight+angleLineToPageDistance,y2:y+pageHeight+angleLineToPageDistance+angleLineHeight,position:'bottom'};var lines=new Array();lines.push(top1);lines.push(top2);lines.push(left1);lines.push(left2);lines.push(right1);lines.push(right2);lines.push(bottom1);lines.push(bottom2);lines=lines.map(function(line){for(key in angleLineTemplate){if(angleLineTemplate.hasOwnProperty(key)){line[key]=angleLineTemplate[key]}}return line});return lines}",
                    custom: "function expression(context){var page=context.context.page;return [];}"
                }
            },
            {
                xtype: 'element_overlap_field',
                itemId: 'element_overlap',
                name: 'element_overlap',
                fieldLabel: i18n.getKey('占位符重叠区域配置'),
            }
        ];
        me.callParent(arguments);
    },
    listeners: {
        afterrender: function (comp) {
            if (!Ext.isEmpty(comp.data)) {
                comp.setValue(comp.data);
            }
        }
    },
    setValue: function (data) {
        var me = this;
        var items = me.items.items;
        Ext.Array.each(items, function (item) {
            if (item.xtype == 'composingelements') {
                if (data['elementTypeId']) {
                    var url = '';
                    if (data.elementType == 'PAGE') {
                        url = composingPath + 'api/pageConfigs/' + data['elementTypeId'];
                    } else if (data.elementType = 'SIGNATURE') {
                        url = composingPath + 'api/signatureTypeConfigs/' + data['elementTypeId'];
                    }
                    item.diySetValue(url);
                }
            } else if (item.xtype == 'expcombo') {
                if (data[item.name] && data[item.name]['expression']) {
                    item.setValue(data[item.name]['expression']);
                }
            } else if (item.itemId == 'element_overlap') {
                if (data.graphData) {
                    item.setValue({
                        graphData: data.graphData,
                        rotateExpression: data['rotateExpression'],
                        topOverlapExpression: data['topOverlapExpression'],
                        bottomOverlapExpression: data['bottomOverlapExpression'],
                        leftOverlapExpression: data['leftOverlapExpression'],
                        rightOverlapExpression: data['rightOverlapExpression'],
                    });
                }
            } else {
                item.diySetValue ? item.diySetValue(data[item.name]) : item.setValue(data[item.name]);
            }
        })
    },
    getValue: function (data) {
        var me = this;
        var items = me.items.items;
        for (var i = 0; i < items.length; i++) {
            var item = items[i];
            if (Ext.isEmpty(item.getValue())) {
                continue;
            }
            if (item.xtype == 'composingelements') {
                data[item.name] = Ext.Number.from(item.getSubmitValue().toString(), 0);
                var elObj = item.getValue();
                var elClazz = elObj[Object.keys(elObj)[0]]['clazz'];
                data['elementType'] = elClazz == 'com.qpp.page.page.config.UnifiedPageConfig' ? 'PAGE' : 'SIGNATURE';
            } else if (item.itemId == 'angleLineExpression') {
                data[item.name] = {
                    "clazz": "com.qpp.cgp.expression.Expression",
                    "expression": item.getValue(),
                    "expressionEngine": "JavaScript",
                    "resultType": "Array"
                }
            } else if (item.xtype == 'expcombo') {
                data[item.name] = {
                    "clazz": "com.qpp.cgp.expression.Expression",
                    "expression": item.getValue(),
                    "expressionEngine": "JavaScript",
                    "resultType": "Number"
                }
            } else if (item.itemId == 'element_overlap') {
                data = Ext.Object.merge(data, item.getValue());
            } else {
                data[item.name] = item.getValue();
            }
        }
        return data;
    }
});
