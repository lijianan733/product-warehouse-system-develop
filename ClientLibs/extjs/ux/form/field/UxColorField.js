/**
 * Created by nan on 2021/9/16
 * 拾色器
 */

Ext.define('Ext.ux.form.field.UxColorField', {
    extend: 'Ext.form.field.Text',
    alias: 'widget.uxcolorfield',
    colorInput: null,
    maxLength: 7,
    enforceMaxLength: true,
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

        '<td width="25px">',
        '<input style=" display:inline;margin-top:-3px;margin-left:3px;width: 24px;height: 24px;border:0px;" value="{%console.log(values)%}" type="color">',
        '</td>',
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
        '<div class="iconTipInfo" id="{id}-tipInfoEl" data-qtip="{[values.isDiyShowTip? null:values.tipInfo]}" ></div>',
        /*
                '<div class="iconTipInfo" id="{id}-tipInfoEl" data-qtip="{tipInfo}"></div>',
        */
        '</td>',
        '</tr>',
        {
            disableFormats: true,
        }
    ],
    setValue: function (value) {
        var me = this,
            inputEl = me.inputEl,
            colorInput = me.colorInput;
        if (inputEl && me.emptyText && !Ext.isEmpty(value)) {
            inputEl.removeCls(me.emptyCls);
            me.valueContainsPlaceholder = false;
        }
        if (colorInput) {
            colorInput.value = value;
        } else {
            me.value = value;
        }
        me.callParent(arguments);
        me.applyEmptyText();
        return me;
    },
    initComponent: function () {
        var me = this;
        Ext.apply(Ext.form.VTypes, {
            '#color': function (value) {
                return (/^#([0-9a-fA-F]{6})$/.test(value));
            },
            '#colorText': '格式如:#aa12c1'
        });
        me.vtype = '#color';
        me.callParent();
        me.on('afterrender', function (display) {
            var input = display.el.dom.getElementsByTagName('input')[1]; //获取到该html元素下的输入组件元素
            var inputEl = Ext.fly(input); //获取到element封装对象
            if (display.value) {
                input.value = display.value;
            }
            display.colorInput = inputEl.dom;
            //这个监听实时改变输入框的值
            inputEl.on('input', function (event, dom) {
                var newValue = dom.value;
                display.setValue(newValue);
                
            })
            //这个监听在组件失焦时改变输入框的值
            inputEl.on("change", function (event, dom) {
                var newValue = dom.value;
                display.setValue(newValue);
                
            });
        });
        me.on('change', function (display, newValue, oldValue) {
            var colorInput = display.colorInput;
            if (colorInput) {
                colorInput.value = newValue;
            } else {
                me.value = newValue;
            }
        });
    }
})