/**
 * Created by nan on 2019/9/24.
 * 重写BaseField,为所有的field添加提示文本
 */

Ext.define('Ext.ux.override.BaseField', {
    override: 'Ext.form.field.Base',
    useNull: false,//是否允许在form中的getValueWithoutNull中使用null作为数值
    promptEmptySymbol: '<font style="color: red;">*</font>',
    labelableInsertions: [
        'beforeBodyEl',
        'afterBodyEl',
        'beforeLabelTpl',
        'afterLabelTpl',
        'beforeSubTpl',
        'afterSubTpl',
        'beforeLabelTextTpl',
        'afterLabelTextTpl',
        'labelAttrTpl',
        /**
         *         var tip = Ext.create('Ext.tip.ToolTip', {
                    target: 'button-tipInfoEl',
                    items: [
                        {
                            xtype: 'image',
                            autoEl: 'div', // wrap in a div
                            width: '100%',
                            src: path + 'partials/test/config/严格模式.jpg'
                        }
                    ]
        });
         */
        'isDiyShowTip',//是否有自定义的提示信息展示方式
        'tipInfo',//新添加的配置，显示一个提示图标，鼠标停留时显示提示信息
        'extra_component',//额外组件
        'extra_componentWidth',//组件的宽
        'extra_componentVisible'//组件是否可见
    ],
    labelableRenderTpl: [

        // body row. If a heighted Field (eg TextArea, HtmlEditor, this must greedily consume height.
        '<tr role="presentation" id="{id}-inputRow" <tpl if="inFormLayout">id="{id}"</tpl> class="{inputRowCls}">',

        // Label cell
        '<tpl if="labelOnLeft">',
        '<td role="presentation" id="{id}-labelCell" style="{labelCellStyle}" {labelCellAttrs}>',
        '{beforeLabelTpl}',
        '<label id="{id}-labelEl" {labelAttrTpl}<tpl if="inputId"> for="{inputId}"</tpl> class="{labelCls}"',
        '<tpl if="labelStyle"> style="{labelStyle}"</tpl>',
        // Required for Opera
        ' unselectable="on"',
        '>',
        '{beforeLabelTextTpl}',
        '<tpl if="fieldLabel">{fieldLabel}{labelSeparator}</tpl>',
        '{afterLabelTextTpl}',
        '</label>',
        '{afterLabelTpl}',
        '</td>',
        '</tpl>',

        // Body of the input. That will be an input element, or, from a TriggerField, a table containing an input cell and trigger cell(s)
        '<td role="presentation" class="{baseBodyCls} {fieldBodyCls} {extraFieldBodyCls}" id="{id}-bodyEl" colspan="{bodyColspan}" role="presentation">',
        '{beforeBodyEl}',

        // Label just sits on top of the input field if labelAlign === 'top'
        '<tpl if="labelAlign==\'top\'">',
        '{beforeLabelTpl}',
        '<div role="presentation" id="{id}-labelCell" style="{labelCellStyle}">',
        '<label id="{id}-labelEl" {labelAttrTpl}<tpl if="inputId"> for="{inputId}"</tpl> class="{labelCls}"',
        '<tpl if="labelStyle"> style="{labelStyle}"</tpl>',
        // Required for Opera
        ' unselectable="on"',
        '>',
        '{beforeLabelTextTpl}',
        '<tpl if="fieldLabel">{fieldLabel}{labelSeparator}</tpl>',
        '{afterLabelTextTpl}',
        '</label>',
        '</div>',
        '{afterLabelTpl}',
        '</tpl>',

        '{beforeSubTpl}',
        '{[values.$comp.getSubTplMarkup(values)]}',
        '{afterSubTpl}',

        // Final TD. It's a side error element unless there's a floating external one
        '<tpl if="msgTarget===\'side\'">',
        '{afterBodyEl}',
        '</td>',
        '<td role="presentation" id="{id}-sideErrorCell" vAlign="{[values.labelAlign===\'top\' && !values.hideLabel ? \'bottom\' : \'middle\']}" style="vertical-align: middle;{[values.autoFitErrors ? \'display:none\' : \'\']}" width="{errorIconWidth}">',
        '<div role="presentation" id="{id}-errorEl" class="{errorMsgCls}" style="display:none"></div>',
        '</td>',
        '<tpl elseif="msgTarget==\'under\'">',
        '<div role="presentation" id="{id}-errorEl" class="{errorMsgClass}" colspan="2" style="display:none"></div>',
        '{afterBodyEl}',
        '</td>',
        '</tpl>',
        '<td role="presentation"  style="{[Ext.isEmpty(values.tipInfo)? \'display:none\' : \'\']}"  width="{errorIconWidth}">',
        '<div class="iconTipInfo" id="{id}-tipInfoEl" data-qtip="{[values.isDiyShowTip? null:values.tipInfo]}"></div>',
        /*
                '<div class="iconTipInfo" id="{id}-tipInfoEl" data-qtip="{tipInfo}"></div>',
        */
        '</td>',

        '<td role="presentation" style="{[values.extra_componentVisible ?  \'\':\'display:none\' ]}" width="{[values.extra_componentWidth]}">',
        '{[values.extra_component]}',
        '</td>',
        '</tr>',
        {
            disableFormats: true,
        }
    ],
    initRenderTpl: function () {
        var me = this;
        if (!Ext.isEmpty(me.allowBlank)) {//有些field是没有定义allowBlank字段
            if (me.labelSeparator && me.labelSeparator.indexOf('*') != -1) {//有定义，且有了*非空提示符,不再需要处理
            } else {
                me.labelSeparator = me.allowBlank ? me.labelSeparator : me.labelSeparator + me.promptEmptySymbol;
            }
        }
        if (!me.hasOwnProperty('renderTpl')) {
            me.renderTpl = me.getTpl('labelableRenderTpl');
        }
        return me.callParent();
    },
    setAllowBlank: function (allowBlank) {
        var me = this;
        me.allowBlank = allowBlank;
        if (allowBlank) {
            me.labelSeparator = ':';
        } else {
            me.labelSeparator = ':<span style="color: rgb(255, 0, 0); padding-left: 2px;">*</span>'
        }
        me.setFieldLabel(me.getFieldLabel());
    },
});
/*
//源代码
    initRenderTpl: function() {
        var me = this;
        if (!me.hasOwnProperty('renderTpl')) {
            me.renderTpl = me.getTpl('labelableRenderTpl');
        }
        return me.callParent();
    }
*/
