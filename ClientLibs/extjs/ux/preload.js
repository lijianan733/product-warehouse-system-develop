/**
 * @Description: 合并为一个文件
 * @author nan
 * @date 2024/6/27
 */
var arr = [
    //外部库
    '<script src="' + '../../raven/cycle.js' + '"></script>',
    '<script src="' + '../../raven/raven.js' + '"></script>',
    '<script src="' + '../../viewer/js/viewer.js' + '"></script>',
    '<script src="' + 'jsonpath.js' + '"></script>',


    '<script src="' + '../../../ClientLibs/jsinq/jsinq-query.js' + '"></script>',
    '<script src="' + '../../../ClientLibs/jsinq/jsinq.js' + '"></script>',
    '<script src="' + '../../../ClientLibs/jsonpath/jsonpath.js' + '"></script>',
    '<script src="' + '../../../ClientLibs/jquery/jquery.min.js' + '"></script>',
    '<script src="' + '../../../ClientLibs/jquery/jqueryform.js' + '"></script>',
    '<script src="' + '../../../ClientLibs/jquery/jquery.magnific-popup.min.js' + '"></script>',


    '<script src="' + 'Util.js' + '"></script>',
    '<script src="' + 'domainObj.js' + '"></script>',
    '<script src="' + 'data/proxy/Rest.js' + '"></script>',
    '<script src="' + 'data/proxy/TreeRest.js' + '"></script>',
    '<script src="' + 'data/proxy/UxMixTreeRest.js' + '"></script>',
    '<script src="' + 'data/proxy/PagingMemoryProxy.js' + '"></script>',
    '<script src="' + 'data/proxy/AttributeVersionRest.js' + '"></script>',

    '<script src="' + 'data/reader/StringReader.js' + '"></script>',
    '<script src="' + 'data/reader/NestJson.js' + '"></script>',
    '<script src="' + 'resource/SourceUrl.js' + '"></script>',
    '<script src="' + 'data/store/UxTreeStore.js' + '"></script>',
    '<script src="' + 'data/store/PagingTreeStore.js' + '"></script>',
//resource Model和function
    '<script src="' + 'resource/resource.js' + '"></script>',

    '<script src="' + 'configuration/ViewConfigModel.js' + '"></script>',
    '<script src="' + 'configuration/MenuModel.js' + '"></script>',
    '<script src="' + 'configuration/ValueTextModel.js' + '"></script>',

    '<script src="' + 'util/Configurable.js' + '"></script>',
    '<script src="' + 'util/ISO8601.js' + '"></script>',
    '<script src="' + 'util/VTypes.js' + '"></script>',

    '<script src="' + 'data/reader/TreeReader.js' + '"></script>',
    '<script src="' + 'data/QueriableStore.js' + '"></script>',
    '<script src="' + 'data/CacheStore.js' + '"></script>',

    '<script src="' + 'filter/Panel.js' + '"></script>',


    '<script src="' + 'grid/Panel.js' + '"></script>',
    '<script src="' + 'grid/GridWithCRUD.js' + '"></script>',
    '<script src="' + 'grid/GridWithCRUD2.js' + '"></script>',
    '<script src="' + 'grid/ComponentGrid.js' + '"></script>',


    '<script src="' + 'grid/column/CTemplate.js' + '"></script>',
    '<script src="' + 'grid/column/ComponentColumn.js' + '"></script>',

    '<script src="' + 'grid/column/EnumColumn.js' + '"></script>',
    '<script src="' + 'grid/column/ArrayColumn.js' + '"></script>',
    '<script src="' + 'grid/column/UxArrayColumn.js' + '"></script>',
    '<script src="' + 'grid/column/UxArrayColumnV2.js' + '"></script>',
    '<script src="' + 'grid/column/ATagColumn.js' + '"></script>',
    '<script src="' + 'grid/column/ImageColumn.js' + '"></script>',
    '<script src="' + 'grid/column/DiyDateColumn.js' + '"></script>',
    '<script src="' + 'grid/column/InputAndBtnColumn.js' + '"></script>',
    '<script src="' + 'grid/column/CurrencyColumn.js' + '"></script>',
    '<script src="' + 'grid/column/AutoBreadWordColumn.js' + '"></script>',

    '<script src="' + 'tree/Panel.js' + '"></script>',
    '<script src="' + 'tree/treecombo.js' + '"></script>',
    '<script src="' + 'tree/UxTreeCombo.js' + '"></script>',
    '<script src="' + 'tree/MaterialTreeCombo.js' + '"></script>',
    '<script src="' + 'view/HalfCheckTree.js' + '"></script>',
    '<script src="' + 'tree/HalfCheckPanel.js' + '"></script>',
    '<script src="' + 'tree/UxTreeComboHasPaging.js' + '"></script>',
    '<script src="' + 'tree/UxTreeComboHasPagingV2.js' + '"></script>',
    '<script src="' + 'tree/JsonTreePanel.js' + '"></script>',
    '<script src="' + 'tree/JsonDataPanel.js' + '"></script>',

    '<script src="' + 'menu/DynamicMenu.js' + '"></script>',
    '<script src="' + 'menu/TabCloseMenu.js' + '"></script>',

    '<script src="' + 'toolbar/Standard.js' + '"></script>',
    '<script src="' + '../../../js/common/commoncomp/MultiLanguageButton.js' + '"></script>',
    '<script src="' + 'toolbar/Edit.js' + '"></script>',
    '<script src="' + 'toolbar/Bottom.js' + '"></script>',
    '<script src="' + 'toolbar/TreePagingToolbar.js' + '"></script>',
    '<script src="' + 'toolbar/SplitBar.js' + '"></script>',

    '<script src="' + 'form/action/Load.js' + '"></script>',
    '<script src="' + 'form/action/Submit.js' + '"></script>',

    '<script src="' + 'form/action/UploadSubmit.js' + '"></script>',

    '<script src="' + 'form/field/TriggerField.js' + '"></script>',
    '<script src="' + 'form/field/FileField.js' + '"></script>',
    '<script src="' + 'form/field/Display.js' + '"></script>',
    '<script src="' + 'form/field/AtagDisplayField.js' + '"></script>',
    '<script src="' + 'form/field/VerifyCode.js' + '"></script>',
    '<script src="' + 'form/field/VTypes.js' + '"></script>',
    '<script src="' + 'form/field/HelpBtnCombo.js' + '"></script>',
    '<script src="' + 'form/field/DateRange.js' + '"></script>',
    '<script src="' + 'form/field/NumberRange.js' + '"></script>',
    '<script src="' + 'form/field/GridComboBox.js' + '"></script>',
    '<script src="' + 'form/field/GridComboBoxList.js' + '"></script>',
    '<script src="' + 'form/field/SingleGridComBox.js' + '"></script>',
    '<script src="' + 'form/field/Timestamp.js' + '"></script>',
    '<script src="' + 'form/field/GridField.js' + '"></script>',
    '<script src="' + 'form/field/ImageDisplayField.js' + '"></script>',


    '<script src="' + 'form/plugin/Validation.js' + '"></script>',
//create by nan 2017.12.29
    '<script src="' + 'form/field/UxFieldContainer.js' + '"></script>',
    '<script src="' + 'form/field/DateTimeField.js' + '"></script>',
    '<script src="' + 'form/field/DateTimePicker.js' + '"></script>',
    '<script src="' + 'form/field/UxFieldSet.js' + '"></script>',
    '<script src="' + 'form/field/UxTextArea.js' + '"></script>',
    '<script src="' + 'form/field/UxTextAreaV2.js' + '"></script>',
    '<script src="' + 'form/field/GridFieldV2.js' + '"></script>',
    '<script src="' + 'form/field/MultiCombo.js' + '"></script>',

    '<script src="' + 'form/field/FileUpLoad.js' + '"></script>',
    '<script src="' + 'form/field/FileUpLoadV2.js' + '"></script>',
    '<script src="' + 'form/field/ImageDisplayField.js' + '"></script>',
    '<script src="' + 'form/field/ObjectValueField.js' + '"></script>',
    '<script src="' + 'form/field/ToggleButton.js' + '"></script>',
    '<script src="' + 'form/field/ToggleButton.js' + '"></script>',
    '<script src="' + 'form/field/ArrayDataField.js' + '"></script>',
    '<script src="' + 'form/field/ItemFieldSet.js' + '"></script>',
    '<script src="' + 'form/field/GridFieldExtendContainer.js' + '"></script>',
    '<script src="' + 'form/field/GridFieldWithCRUD.js' + '"></script>',
    '<script src="' + 'form/field/GridFieldWithCRUDV2.js' + '"></script>',
    '<script src="' + 'form/field/DDContainer.js' + '"></script>',
    '<script src="' + 'form/field/RangeValueField.js' + '"></script>',
    '<script src="' + 'form/field/GridFieldHasComplementaryData.js' + '"></script>',
    '<script src="' + 'form/field/OptionalConfigContainer.js' + '"></script>',
    '<script src="' + 'form/field/ImagesPanel.js' + '"></script>',
    '<script src="' + 'form/field/RangeValueFieldV2.js' + '"></script>',
    '<script src="' + 'form/field/JsonPathSelector.js' + '"></script>',
    '<script src="' + 'form/field/UxColorField.js' + '"></script>',

    '<script src="' + 'form/field/CreateChangeCombo.js' + '"></script>',
    '<script src="' + 'form/field/CreateNextStepWindow.js' + '"></script>',
    '<script src="' + 'form/field/CreateTitleItem.js' + '"></script>',
    '<script src="' + 'form/field/CreateWindow.js' + '"></script>',
    '<script src="' + 'form/field/CreateLoadingComp.js' + '"></script>',
    '<script src="' + 'form/field/MinMaxField.js' + '"></script>',

    '<script src="' + 'form/Basic.js' + '"></script>',

    '<script src="' + 'form/Panel.js' + '"></script>',
    '<script src="' + 'form/ErrorStrickForm.js' + '"></script>',

    '<script src="' + '../src/ux/permission/ActionChecker.js' + '"></script>',
    '<script src="' + 'ui/GridPage.js' + '"></script>',
    '<script src="' + 'ui/EditPage.js' + '"></script>',
    '<script src="' + 'ui/Page.js' + '"></script>',

//    '<script  src="' +
//         'view/Table.js"></script>',

    '<script src="' + 'view/Animated.js' + '"></script>',
    '<script src="' + 'view/DragSelector.js' + '"></script>',
    '<script src="' + 'view/LabelEditor.js' + '"></script>',


    '<script src="' + 'view/Draggable.js' + '"></script>',
    '<script src="' + 'view/ComponentView.js' + '"></script>',
    '<script src="' + 'layout/UxMultiBoundList.js' + '"></script>',
    '<script src="' + 'view/MultiBoundList.js' + '"></script>',
    '<script src="' + 'view/KeyValueDisplayView.js' + '"></script>',

//新增一个弹窗
    '<script src="' + 'window/Window.js' + '"></script>',
    '<script src="' + 'window/ShowJsonDataWindow.js' + '"></script>',
    '<script src="' + 'window/ShowJsonDataWindowV2.js' + '"></script>',
    '<script src="' + 'window/CheckImageWindow.js' + '"></script>',
    '<script src="' + 'window/SuperWindow.js' + '"></script>',
    '<script src="' + 'window/ImageViewer.js' + '"></script>',

//新增多语言tab
    '<script src="' + 'tab/Panel.js' + '"></script>',
    '<script src="' + 'form/field/I18nDisplay.js' + '"></script>',
    '<script src="' + 'override/Table.js' + '"></script>',
    '<script src="' + 'override/RowExpander.js' + '"></script>',
    '<script src="' + 'override/Component.js' + '"></script>',
    '<script src="' + 'override/BaseField.js' + '"></script>',
    '<script src="' + 'override/BaseFieldContainer.js' + '"></script>',
    '<script src="' + 'override/Window.js' + '"></script>',
    '<script src="' + 'override/Picker.js' + '"></script>',
    '<script src="' + 'override/Column.js' + '"></script>',
    '<script src="' + 'override/OverRideSubmit.js' + '"></script>',
    '<script src="' + 'override/CheckboxGroup.js' + '"></script>',
    '<script src="' + 'override/RadioGroup.js' + '"></script>',
    '<script src="' + 'override/TabPanel.js' + '"></script>',
    '<script src="' + 'override/LayoutContext.js' + '"></script>',
    '<script src="' + 'override/Cookies.js' + '"></script>',
    '<script src="' + 'override/Form.js' + '"></script>',
    '<script src="' + 'override/Text.js' + '"></script>',
    '<script src="' + 'override/Tip.js' + '"></script>',
    '<script src="' + 'override/ToolTip.js' + '"></script>',
    '<script src="' + 'override/BoundList.js' + '"></script>',
    '<script src="' + 'override/MenuManager.js' + '"></script>',
    '<script src="' + 'override/PagingToolbar.js' + '"></script>',
    '<script src="' + 'override/RowNumberer.js' + '"></script>',
    '<script src="' + 'override/DragZone.js' + '"></script>',
    '<script src="' + 'override/PanelTable.js' + '"></script>',
    '<script src="' + 'override/Store.js' + '"></script>',
    '<script src="' + 'override/Field.js' + '"></script>',
    '<script src="' + 'override/NumberField.js' + '"></script>',

    //插件
    '<script src="' + 'pluging/ShowSelectedRecord.js' + '"></script>',
    '<script src="' + 'pluging/CrossPageSelect.js' + '"></script>',

    '<script src="' + '../../../js/common/commoncomp/QueryGrid.js' + '"></script>',
    '<script src="' + '../../../js/common/store/AllWebsite.js' + '"></script>',
    '<script src="' + '../../../js/common/field/WebsiteCombo.js' + '"></script>',
    '<script src="' + '../../../js/common/model/ProductCategory.js' + '"></script>',
    '<script src="' + '../../../js/common/store/ProductCategory.js' + '"></script>',
    '<script src="' + '../../../js/common/field/WebsiteCombo.js' + '"></script>',
    '<script src="' + '../../../js/common/field/ProductCategoryCombo.js' + '"></script>',
    '<script src="' + '../../../js/common/field/BooleanCombo.js' + '"></script>',
    '<script src="' + '../../../js/common/controller/Format.js' + '"></script>',
    '<script src="' + '../../../js/common/controller/Packer.js' + '"></script>',

    //初始化配置
    '<script src="' + '../src/ux/Initialization.js' + '"></script>',

];
var valueExArr = [
    //valueEx相关文件
    '<script src="' + '../../../ClientLibs/codemirror/jshint.js' + '"></script>',
    '<script src="' + '../../../ClientLibs/codemirror/codemirror.js' + '"></script>',
    '<script src="' + '../../../ClientLibs/codemirror/javascript.js' + '"></script>',
    '<script src="' + '../../../ClientLibs/codemirror/javascript-lint.js' + '"></script>',
    '<script src="' + '../../../ClientLibs/codemirror/lint.js' + '"></script>',
    '<script src="' + '../../../ClientLibs/codemirror/matchbrackets.js' + '"></script>',

    '<script src="' + '../../../js/common/valueExV3/model/ExpressionModel.js' + '"></script>',
    '<script src="' + '../../../js/common/condition/model/ContentAttributeModel.js' + '"></script>',
    '<script src="' + '../../../js/common/condition/store/ContentAttributeStore.js' + '"></script>',
    '<script src="' + '../../../js/common/commoncomp/JSExpressionInputField.js' + '"></script>',
    '<script src="' + '../../../js/common/commoncomp/AttributeJSExpressionInputField.js' + '"></script>',
    '<script src="' + '../../../js/common/condition/controller/Controller.js' + '"></script>',
    '<script src="' + '../../../js/common/condition/config/Config.js' + '"></script>',
    '<script src="' + '../../../js/tools/expressiontemplate/store/Store.js' + '"></script>',
    '<script src="' + '../../../js/tools/expressiontemplate/view/ExpressionTemplateGrid.js' + '"></script>',
    '<script src="' + '../../../js/common/condition/view/UseTemplateBtn.js' + '"></script>',
    '<script src="' + '../../../js/common/condition/view/customexpression/CustomConditionContentGrid.js' + '"></script>',
    '<script src="' + '../../../js/common/condition/view/customexpression/Detail.js' + '"></script>',
    '<script src="' + '../../../js/common/condition/view/customexpression/Option.js' + '"></script>',
    '<script src="' + '../../../js/common/condition/view/customexpression/Operator.js' + '"></script>',
    '<script src="' + '../../../js/common/condition/view/customexpression/Template.js' + '"></script>',
    '<script src="' + '../../../js/common/condition/view/customexpression/togglebuttoncontainer.js' + '"></script>',
    '<script src="' + '../../../js/common/condition/view/customexpression/HelpInfo.js' + '"></script>',
    '<script src="' + '../../../js/common/field/TextareCodemirror.js' + '"></script>',
    '<script src="' + '../../../js/common/condition/view/customexpression/CustomProfileContentTreePanel.js' + '"></script>',
    '<script src="' + '../../../js/common/condition/view/customexpression/CustomConditionWindow.js' + '"></script>',
    '<script src="' + '../../../js/common/condition/view/customexpression/ExpressionFieldV2.js' + '"></script>',

    '<script src="' + '../../../js/common/condition/view/ConditionGrid.js' + '"></script>',
    '<script src="' + '../../../js/common/condition/view/ExpressionTextarea.js' + '"></script>',
    '<script src="' + '../../../js/common/condition/view/ConditionContainer.js' + '"></script>',
    '<script src="' + '../../../js/common/condition/ConditionFieldV3.js' + '"></script>',
    '<script src="' + '../../../js/common/condition/view/CustomConditionPanel.js' + '"></script>',
    '<script src="' + '../../../js/common/condition/view/MultiAttributePicker.js' + '"></script>',
    '<script src="' + '../../../js/common/condition/view/ConditionMultiAttributeFieldPanel.js' + '"></script>',
    '<script src="' + '../../../js/common/condition/view/ConditionQtyGrid.js' + '"></script>',
    '<script src="' + '../../../js/common/condition/view/ConditionFieldContainer.js' + '"></script>',
    '<script src="' + '../../../js/common/condition/view/ConditionValueGridField.js' + '"></script>',
    '<script src="' + '../../../js/common/condition/view/ConditionValueGrid.js' + '"></script>',
    '<script src="' + '../../../js/common/conditionv2/config/Config.js' + '"></script>',
    '<script src="' + '../../../js/common/conditionv2/controller/MainController.js' + '"></script>',
    '<script src="' + '../../../js/common/conditionv2/view/JsonPathTreeCombo.js' + '"></script>',
    '<script src="' + '../../../js/common/valueExV3/ValueExComponentColumn.js' + '"></script>',
    '<script src="' + '../../../js/common/valueExV3/view/ExpressionField.js' + '"></script>',
    '<script src="' + '../../../js/common/valueExV3/ComboValueExField.js' + '"></script>',
    '<script src="' + '../../../js/common/valueExV3/ValueExField.js' + '"></script>',
    '<script src="' + '../../../js/common/valueExV3/ComboValueExFieldV2.js' + '"></script>',
];
arr = arr.map(function (item) {
    item = item.replace('<script src="', '');
    item = item.replace('"></script>', '');
    return item;
});

valueExArr = valueExArr.map(function (item) {
    item = item.replace('<script src="', '');
    item = item.replace('"></script>', '');
    return item;
});
const fs = require('fs');
const nodePath = require('path');
/*
const {minify} = require('uglify-js');
*/
// 定义需要合并的文件列表（相对于当前脚本文件的路径）
const filesToMerge = arr;
// 读取并合并文件内容
deal = function (filesToMerge, path) {
// 定义输出合并后的文件名
// 创建一个空字符串，用于存储所有文件内容
    let mergedContent = '';
    filesToMerge.forEach(file => {
        const filePath = nodePath.join(__dirname, file); // 构建文件的绝对路径
        const fileContent = fs.readFileSync(filePath, 'utf8');
        mergedContent += fileContent + '\n'; // 每个文件内容后面加上换行符
    });
    const outputPath = nodePath.join(__dirname, path);
    fs.writeFileSync(outputPath, mergedContent);
    console.log('File compressed successfully:', outputPath);
    /* const minified = minify(mergedContent);
     const outputFile = 'combined.min.js'; // 输出的压缩文件
     fs.writeFileSync(outputFile, minified.code, 'utf8');
     console.log(`File  has been minified to ${outputFile}`);*/
};
deal(filesToMerge, 'combined.js');
deal(valueExArr, '../../exclusive/js/valueexcombined.js');
var repoPath = process.cwd();
repoPath = repoPath.replace('\\ClientLibs\\extjs\\ux', '');
// 记录文件变化的git文件，监控其改变
var gitXml = repoPath + '\\.idea\\workspace.xml';

// 设置文件系统监视器监控文件变化
let timerId;
fs.watch(gitXml, {recursive: true}, (eventType, filename) => {
    console.log(filename)
    console.log(`File ${filename} changed. Event type: ${eventType}`);
    // 重新获取仓库状态
    // 使用 simple-git 查询待提交文件
    clearTimeout(timerId);
    timerId = setTimeout(() => {
        deal(filesToMerge, 'combined.js');
        deal(valueExArr, '../../exclusive/js/valueexcombined.js');
    }, 250);
});

